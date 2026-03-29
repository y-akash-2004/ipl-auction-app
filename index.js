const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const AuctionEngine = require('./engine');

const app = express();
const server = http.createServer(app);

// ─── Render deployment notes ────────────────────────────────────────────
// 1. Render terminates idle WebSocket connections after 55s → pingInterval
//    must be < 55s and pingTimeout must be > pingInterval.
// 2. Render's proxy strips/rewrites headers so WebSocket upgrades can fail
//    on the free tier. We support both polling and websocket with polling
//    as the reliable fallback.
// 3. CORS origin must match the actual Render URL (set via env var) so
//    Socket.IO handshakes aren't blocked.
// ────────────────────────────────────────────────────────────────────────
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || '*';

const io = new Server(server, {
  cors: {
    origin: CLIENT_ORIGIN,
    methods: ['GET', 'POST'],
    credentials: false
  },
  allowEIO3: true,
  transports: ['polling', 'websocket'],   // polling first — works on all proxies
  pingTimeout: 60000,                      // must be > pingInterval
  pingInterval: 25000,                     // < Render's 55s idle timeout
  upgradeTimeout: 10000,
  maxHttpBufferSize: 1e6
});

// Trust Render's reverse proxy (needed for req.ip, secure cookies, etc.)
app.set('trust proxy', 1);

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client')));

const engine = new AuctionEngine(io);

// REST endpoints
app.get('/api/state',   (req, res) => res.json(engine.getState()));
app.get('/api/teams',   (req, res) => res.json(engine.teams));
app.get('/api/players', (req, res) => res.json(engine.players));
app.get('/api/logs',    (req, res) => res.json(engine.logs));

// Health check — Render pings this to keep the service alive
app.get('/health', (req, res) => res.json({ ok: true, status: engine.status, uptime: process.uptime() }));

// SPA fallback — serve index.html for all non-API routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client', 'index.html'));
});

// Socket.IO connection handler
io.on('connection', (socket) => {
  const transport = socket.conn.transport.name;
  console.log(`[+] Connected: ${socket.id} via ${transport}`);
  socket.emit('state_sync', engine.getState());

  // Log transport upgrades (polling → websocket)
  socket.conn.on('upgrade', (newTransport) => {
    console.log(`[~] Upgraded: ${socket.id} → ${newTransport.name}`);
  });

  socket.on('join', ({ name, teamId, role }) => {
    if (!name || !role) return socket.emit('join_result', { error: 'Missing name or role.' });
    const result = engine.assignUser(socket.id, name, teamId, role);
    socket.emit('join_result', result);
    if (result.success) {
      engine.log('system', `👤 ${name} joined as ${role === 'admin' ? 'Admin' : engine.getTeam(teamId)?.abbr || 'Viewer'}`);
    }
  });

  socket.on('start_auction',  () => { socket.emit('action_result', engine.startAuction(socket.id)); });
  socket.on('pause_auction',  () => { socket.emit('action_result', engine.pauseAuction(socket.id)); });
  socket.on('resume_auction', () => { socket.emit('action_result', engine.resumeAuction(socket.id)); });
  socket.on('next_player',    () => { socket.emit('action_result', engine.nextPlayer(socket.id)); });
  socket.on('mark_sold',      () => { socket.emit('action_result', engine.markSold(socket.id)); });
  socket.on('mark_unsold',    () => { socket.emit('action_result', engine.markUnsold(socket.id)); });
  socket.on('reset_auction',  () => { socket.emit('action_result', engine.resetAuction(socket.id)); });

  socket.on('place_bid', ({ amount }) => {
    socket.emit('bid_result', engine.placeBid(socket.id, amount));
  });

  socket.on('disconnect', (reason) => {
    console.log(`[-] Disconnected: ${socket.id} (${reason})`);
    engine.removeUser(socket.id);
  });

  socket.on('error', (err) => {
    console.error(`[!] Socket error ${socket.id}:`, err.message);
  });
});

// Graceful shutdown — important on Render where containers restart
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down gracefully...');
  engine._clearTimer();
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🏏 IPL Auction Server running on port ${PORT}`);
  console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`   CORS origin: ${CLIENT_ORIGIN}\n`);
});
