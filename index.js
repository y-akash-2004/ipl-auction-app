const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const path = require('path');
const AuctionEngine = require('./engine');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '/client')));

// Single global auction room
const engine = new AuctionEngine(io);

// REST - get full state
app.get('/api/state', (req, res) => res.json(engine.getState()));
app.get('/api/teams', (req, res) => res.json(engine.teams));
app.get('/api/players', (req, res) => res.json(engine.players));
app.get('/api/logs', (req, res) => res.json(engine.logs));

// Serve client for any non-API route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '/client/index.html'));
});

io.on('connection', (socket) => {
  console.log(`[+] Connected: ${socket.id}`);
  socket.emit('state_sync', engine.getState());

  socket.on('join', ({ name, teamId, role }) => {
    const result = engine.assignUser(socket.id, name, teamId, role);
    socket.emit('join_result', result);
    if (result.success) {
      engine.log('system', `👤 ${name} joined as ${role === 'admin' ? 'Admin' : engine.getTeam(teamId)?.abbr || 'Viewer'}`);
    }
  });

  socket.on('start_auction',  () => { const r = engine.startAuction(socket.id);  socket.emit('action_result', r); });
  socket.on('pause_auction',  () => { const r = engine.pauseAuction(socket.id);  socket.emit('action_result', r); });
  socket.on('resume_auction', () => { const r = engine.resumeAuction(socket.id); socket.emit('action_result', r); });
  socket.on('next_player',    () => { const r = engine.nextPlayer(socket.id);    socket.emit('action_result', r); });
  socket.on('mark_sold',      () => { const r = engine.markSold(socket.id);      socket.emit('action_result', r); });
  socket.on('mark_unsold',    () => { const r = engine.markUnsold(socket.id);    socket.emit('action_result', r); });
  socket.on('reset_auction',  () => { const r = engine.resetAuction(socket.id);  socket.emit('action_result', r); });

  socket.on('place_bid', ({ amount }) => {
    const r = engine.placeBid(socket.id, amount);
    socket.emit('bid_result', r);
  });

  socket.on('disconnect', () => {
    console.log(`[-] Disconnected: ${socket.id}`);
    engine.removeUser(socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`\n🏏 IPL Auction Server running at http://localhost:${PORT}\n`));
