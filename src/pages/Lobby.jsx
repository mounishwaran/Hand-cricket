import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, GameButton } from '../components';
import { useRoom } from '../context';
import { clearSession } from '../utils';

const Lobby = () => {
  const navigate = useNavigate();
  const { roomId, roomName, host, players, isHost, leaveRoom, settings, matchType } = useRoom();
  const [copied, setCopied] = useState(false);

  const handleCopyRoomCode = () => {
    navigator.clipboard.writeText(roomId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleLeaveRoom = () => {
    leaveRoom();
    clearSession();
    navigate('/');
  };

  const handleMatchSettings = () => {
    navigate('/match-settings');
  };

  const handleStartMatch = () => {
    if (matchType === '1v1') {
      navigate('/toss');
    } else {
      navigate('/match-settings');
    }
  };

  const is1v1 = matchType === '1v1';
  const requiredPlayers = is1v1 ? 2 : 2;
  const canStartMatch = players.length >= requiredPlayers;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Room Info Card */}
        <GlassCard className="p-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-3">{roomName}</h2>
            
            {/* Room Code with Copy Button */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="bg-white/10 px-6 py-3 rounded-xl">
                <span className="text-2xl font-mono font-bold text-purple-400">{roomId}</span>
              </div>
              <button
                onClick={handleCopyRoomCode}
                className="p-3 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                {copied ? '✅' : '📋'}
              </button>
            </div>

            {/* Player Count */}
            <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full">
              <span className="text-gray-400">
                {is1v1 ? `Players: ${players.length}/2` : `Players: ${players.length}`}
              </span>
            </div>
          </div>
        </GlassCard>

        {/* Host Card */}
        <GlassCard className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-full flex items-center justify-center text-3xl">
              👑
            </div>
            <div>
              <p className="text-sm text-gray-400 mb-1">Host</p>
              <p className="text-2xl font-bold text-white">{host?.name}</p>
            </div>
          </div>
        </GlassCard>

        {/* Players List */}
        <GlassCard className="p-6">
          <h3 className="text-xl font-bold text-white mb-4">Players Joined</h3>
          <div className="space-y-3">
            <AnimatePresence>
              {players.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {player.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-white font-medium text-lg flex-1">{player.name}</span>
                  {player.isHost && (
                    <span className="text-2xl text-yellow-400">👑</span>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Waiting message for 1v1 */}
          {is1v1 && players.length < 2 && (
            <div className="mt-4 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl">
              <p className="text-yellow-400 text-center font-medium">
                ⏳ Waiting for one more player...
              </p>
            </div>
          )}
        </GlassCard>

        {/* Action Buttons */}
        <div className="space-y-3">
          {isHost && (
            <>
              <GameButton
                variant="outline"
                className="w-full"
                onClick={handleMatchSettings}
              >
                ⚙️ Match Settings
              </GameButton>
              <GameButton
                variant="primary"
                className="w-full"
                onClick={handleStartMatch}
                disabled={!canStartMatch}
              >
                🏏 Start Match
              </GameButton>
              {!canStartMatch && (
                <p className="text-center text-sm text-gray-400">
                  {is1v1 ? 'Need 2 players to start' : 'Need at least 2 players to start'}
                </p>
              )}
            </>
          )}
          <GameButton
            variant="danger"
            className="w-full"
            onClick={handleLeaveRoom}
          >
            🚪 Leave Room
          </GameButton>
        </div>
      </motion.div>
    </div>
  );
};

export default Lobby;
