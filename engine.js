const { TEAMS, PLAYERS, getNextBidIncrement, formatLakhs } = require('./data');

class AuctionEngine {
  constructor(io) {
    this.io = io;
    this.reset();
  }

  reset() {
    this.status = 'LOBBY'; // LOBBY | LIVE | PAUSED | COMPLETED
    this.teams = JSON.parse(JSON.stringify(TEAMS));
    this.players = JSON.parse(JSON.stringify(PLAYERS));
    this.playerQueue = [...this.players].sort(() => Math.random() - 0.5);
    this.queueIdx = 0;
    this.currentPlayer = null;
    this.currentBid = 0;
    this.currentBidTeamId = null;
    this.timer = null;
    this.timerSeconds = 0;
    this.bidLock = false;
    this.bids = [];
    this.logs = [];
    this.purchases = [];
    this.connectedUsers = {}; // socketId -> { name, teamId, role }
    this.adminSocketId = null;
    this.roundNo = 0;
    this.log('system', '🏟 Auction room created. Waiting for admin to start.');
  }

  log(type, message, meta = {}) {
    const entry = { type, message, meta, time: new Date().toISOString() };
    this.logs.unshift(entry);
    if (this.logs.length > 200) this.logs.pop();
    this.io.emit('log_event', entry);
    return entry;
  }

  getState() {
    return {
      status: this.status,
      teams: this.teams,
      currentPlayer: this.currentPlayer,
      currentBid: this.currentBid,
      currentBidTeamId: this.currentBidTeamId,
      timerSeconds: this.timerSeconds,
      logs: this.logs.slice(0, 50),
      purchases: this.purchases,
      queueIdx: this.queueIdx,
      totalPlayers: this.playerQueue.length,
      connectedUsers: Object.values(this.connectedUsers),
    };
  }

  getTeam(id) { return this.teams.find(t => t.id === id); }
  getPlayer(id) { return this.players.find(p => p.id === id); }

  assignUser(socketId, name, teamId, role) {
    // Check team not already taken
    if (teamId && role === 'owner') {
      const taken = Object.values(this.connectedUsers).find(u => u.teamId === teamId && u.socketId !== socketId);
      if (taken) return { error: 'Team already taken by another user.' };
    }
    this.connectedUsers[socketId] = { socketId, name, teamId, role };
    this.io.emit('users_updated', Object.values(this.connectedUsers));
    this.io.emit('teams_updated', this.teams);
    return { success: true };
  }

  removeUser(socketId) {
    delete this.connectedUsers[socketId];
    this.io.emit('users_updated', Object.values(this.connectedUsers));
  }

  startAuction(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin can start.' };
    if (this.status === 'LIVE') return { error: 'Already live.' };
    this.status = 'LIVE';
    this.log('system', '🔨 Auction has started! Let the bidding begin!');
    this.io.emit('auction_started', this.getState());
    this.nextPlayer();
    return { success: true };
  }

  pauseAuction(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin can pause.' };
    if (this.status !== 'LIVE') return { error: 'Not live.' };
    this.status = 'PAUSED';
    this._clearTimer();
    this.log('system', '⏸ Auction paused by admin.');
    this.io.emit('auction_paused', this.getState());
    return { success: true };
  }

  resumeAuction(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin can resume.' };
    if (this.status !== 'PAUSED') return { error: 'Not paused.' };
    this.status = 'LIVE';
    this.log('system', '▶ Auction resumed.');
    this.io.emit('auction_resumed', this.getState());
    if (this.currentPlayer) this._startTimer(15);
    return { success: true };
  }

  nextPlayer(socketId) {
    if (socketId) {
      const user = this.connectedUsers[socketId];
      if (!user || user.role !== 'admin') return { error: 'Only admin.' };
    }
    if (this.status !== 'LIVE') return { error: 'Auction not live.' };
    this._clearTimer();

    // Find next available player
    while (this.queueIdx < this.playerQueue.length) {
      const p = this.playerQueue[this.queueIdx];
      if (p.status === 'available') break;
      this.queueIdx++;
    }

    if (this.queueIdx >= this.playerQueue.length) {
      return this.completeAuction();
    }

    this.currentPlayer = this.playerQueue[this.queueIdx];
    this.currentBid = this.currentPlayer.base;
    this.currentBidTeamId = null;
    this.roundNo++;
    this.bidLock = false;
    this.log('player', `📋 Up for bid: ${this.currentPlayer.name} (${this.currentPlayer.role}) — Base: ${formatLakhs(this.currentPlayer.base)}`);
    this.io.emit('player_changed', { player: this.currentPlayer, currentBid: this.currentBid, round: this.roundNo });
    this._startTimer(20);
    return { success: true };
  }

  placeBid(socketId, amount) {
    if (this.bidLock) return { error: 'Bid locked, processing.' };
    if (this.status !== 'LIVE') return { error: 'Auction not live.' };
    if (!this.currentPlayer) return { error: 'No active player.' };

    const user = this.connectedUsers[socketId];
    if (!user || !user.teamId) return { error: 'No team assigned.' };

    const team = this.getTeam(user.teamId);
    if (!team) return { error: 'Team not found.' };

    // --- VALIDATION ---
    const minBid = this.currentBid + getNextBidIncrement(this.currentBid);
    if (amount < minBid) return { error: `Minimum bid is ${formatLakhs(minBid)}` };
    if (amount > team.purse) return { error: `Insufficient purse! You have ${formatLakhs(team.purse)}` };
    if (team.squad.length >= team.maxSquad) return { error: 'Squad is full (25 players max).' };
    if (this.currentPlayer.overseas && team.overseasCount >= team.maxOverseas) return { error: 'Overseas limit reached (8 max).' };
    if (this.currentBidTeamId === team.id) return { error: "You're already the highest bidder." };

    // Lock to prevent race conditions
    this.bidLock = true;
    setTimeout(() => { this.bidLock = false; }, 300);

    this.currentBid = amount;
    this.currentBidTeamId = team.id;

    const bidEntry = {
      playerId: this.currentPlayer.id,
      teamId: team.id,
      teamAbbr: team.abbr,
      amount,
      round: this.roundNo,
      time: new Date().toISOString(),
    };
    this.bids.push(bidEntry);

    this.log('bid', `💰 ${team.abbr} bids ${formatLakhs(amount)} for ${this.currentPlayer.name}`, { teamId: team.id, teamColor: team.color });
    this.io.emit('bid_updated', { currentBid: amount, currentBidTeamId: team.id, team, bid: bidEntry });
    this._startTimer(12); // Reset timer on each bid
    return { success: true };
  }

  markSold(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin.' };
    return this._processSold();
  }

  markUnsold(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin.' };
    return this._processUnsold();
  }

  _processUnsold() {
    if (!this.currentPlayer) return { error: 'No active player.' };
    this._clearTimer();
    const p = this.currentPlayer;
    p.status = 'unsold';
    this.log('unsold', `❌ ${p.name} goes UNSOLD.`);
    this.io.emit('player_unsold', { player: p });
    this.queueIdx++;
    setTimeout(() => this.nextPlayer(), 2000);
    return { success: true };
  }

  _processSold() {
    if (!this.currentPlayer) return { error: 'No active player.' };
    if (!this.currentBidTeamId) return this._processUnsold();
    this._clearTimer();

    const p = this.currentPlayer;
    const team = this.getTeam(this.currentBidTeamId);
    const price = this.currentBid;

    p.status = 'sold';
    p.soldTo = team.id;
    p.soldPrice = price;
    team.purse -= price;
    team.squad.push({ ...p, soldPrice: price });
    if (p.overseas) team.overseasCount++;

    const purchase = { playerId: p.id, playerName: p.name, teamId: team.id, teamAbbr: team.abbr, price, time: new Date().toISOString() };
    this.purchases.push(purchase);

    this.log('sold', `🔨 SOLD! ${p.name} → ${team.abbr} for ${formatLakhs(price)}`, { teamId: team.id, teamColor: team.color, price });
    this.io.emit('player_sold', { player: p, team, price, purchase });
    this.io.emit('teams_updated', this.teams);

    this.queueIdx++;
    setTimeout(() => this.nextPlayer(), 3000);
    return { success: true };
  }

  _startTimer(seconds) {
    this._clearTimer();
    this.timerSeconds = seconds;
    this.io.emit('timer_updated', { seconds: this.timerSeconds });
    this.timer = setInterval(() => {
      this.timerSeconds--;
      this.io.emit('timer_updated', { seconds: this.timerSeconds });
      if (this.timerSeconds <= 0) {
        this._clearTimer();
        this._processSold();
      }
    }, 1000);
  }

  _clearTimer() {
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    this.timerSeconds = 0;
  }

  completeAuction() {
    this.status = 'COMPLETED';
    this._clearTimer();
    this.log('system', '🏆 Auction Complete! All players have been auctioned.');
    this.io.emit('auction_completed', this.getState());
    return { success: true };
  }

  resetAuction(socketId) {
    const user = this.connectedUsers[socketId];
    if (!user || user.role !== 'admin') return { error: 'Only admin.' };
    const users = { ...this.connectedUsers };
    const adminId = socketId;
    this.reset();
    this.connectedUsers = users;
    this.log('system', '🔄 Auction has been reset by admin.');
    this.io.emit('auction_reset', this.getState());
    return { success: true };
  }
}

module.exports = AuctionEngine;
