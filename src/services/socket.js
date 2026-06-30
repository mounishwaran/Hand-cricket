import { io } from 'socket.io-client';

class SocketService {
  constructor() {
    this.socket = null;
    this.connected = false;
  }

  connect(url = 'http://localhost:3000') {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(url, {
      autoConnect: false,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    this.setupEventListeners();
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.connected = false;
    }
  }

  setupEventListeners() {
    if (!this.socket) return;

    this.socket.on('connect', () => {
      this.connected = true;
      console.log('Socket connected');
    });

    this.socket.on('disconnect', () => {
      this.connected = false;
      console.log('Socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    // Room events
    this.socket.on('room:created', (data) => {
      console.log('Room created:', data);
    });

    this.socket.on('room:joined', (data) => {
      console.log('Room joined:', data);
    });

    this.socket.on('room:player-joined', (data) => {
      console.log('Player joined room:', data);
    });

    this.socket.on('room:player-left', (data) => {
      console.log('Player left room:', data);
    });

    this.socket.on('room:settings-updated', (data) => {
      console.log('Room settings updated:', data);
    });

    // Team events
    this.socket.on('team:formed', (data) => {
      console.log('Teams formed:', data);
    });

    this.socket.on('team:player-added', (data) => {
      console.log('Player added to team:', data);
    });

    // Match events
    this.socket.on('match:toss-result', (data) => {
      console.log('Toss result:', data);
    });

    this.socket.on('match:started', (data) => {
      console.log('Match started:', data);
    });

    this.socket.on('match:ball-result', (data) => {
      console.log('Ball result:', data);
    });

    this.socket.on('match:score-updated', (data) => {
      console.log('Score updated:', data);
    });

    this.socket.on('match:wicket', (data) => {
      console.log('Wicket:', data);
    });

    this.socket.on('match:ended', (data) => {
      console.log('Match ended:', data);
    });

    // Error events
    this.socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  }

  // Room methods
  createRoom(roomData) {
    if (!this.socket?.connected) return;
    this.socket.emit('room:create', roomData);
  }

  joinRoom(roomData) {
    if (!this.socket?.connected) return;
    this.socket.emit('room:join', roomData);
  }

  leaveRoom(roomId) {
    if (!this.socket?.connected) return;
    this.socket.emit('room:leave', { roomId });
  }

  updateRoomSettings(settings) {
    if (!this.socket?.connected) return;
    this.socket.emit('room:update-settings', settings);
  }

  // Team methods
  formTeams(teamsData) {
    if (!this.socket?.connected) return;
    this.socket.emit('team:form', teamsData);
  }

  addPlayerToTeam(teamId, playerId) {
    if (!this.socket?.connected) return;
    this.socket.emit('team:add-player', { teamId, playerId });
  }

  // Match methods
  performToss(tossData) {
    if (!this.socket?.connected) return;
    this.socket.emit('match:toss', tossData);
  }

  startMatch(matchData) {
    if (!this.socket?.connected) return;
    this.socket.emit('match:start', matchData);
  }

  submitBall(ballData) {
    if (!this.socket?.connected) return;
    this.socket.emit('match:submit-ball', ballData);
  }

  substitutePlayer(substitutionData) {
    if (!this.socket?.connected) return;
    this.socket.emit('match:substitute', substitutionData);
  }

  endMatch(matchData) {
    if (!this.socket?.connected) return;
    this.socket.emit('match:end', matchData);
  }

  // Utility methods
  isConnected() {
    return this.connected && this.socket?.connected;
  }

  getSocket() {
    return this.socket;
  }
}

const socketService = new SocketService();

export default socketService;
