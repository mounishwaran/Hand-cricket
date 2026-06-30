import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Input, Card } from '../components';
import { useRoom } from '../context';
import { generateRoomCode, generatePlayerId, saveSession } from '../utils';

const CreateRoom = () => {
  const navigate = useNavigate();
  const { createRoom } = useRoom();
  const [roomName, setRoomName] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [matchType, setMatchType] = useState('1v1');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!roomName.trim()) newErrors.roomName = 'Room name is required';
    if (!playerName.trim()) newErrors.playerName = 'Player name is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const roomId = generateRoomCode();
    const playerId = generatePlayerId();

    createRoom({
      roomId,
      roomName,
      host: {
        id: playerId,
        name: playerName,
        isHost: true,
      },
    });

    saveSession({ playerId, roomId, playerName });
    navigate('/lobby');
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md"
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Create Room
      </h2>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Room Name"
            placeholder="Enter room name"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            error={errors.roomName}
          />
          <Input
            label="Your Name"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            error={errors.playerName}
          />
          <div>
            <label className="text-sm font-medium text-gray-300 mb-2 block">
              Match Type
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['1v1', 'Team'].map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setMatchType(type)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    matchType === type
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {type === '1v1' ? '1 vs 1' : 'Team Match'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate('/')}
            >
              Back
            </Button>
            <Button type="submit" className="flex-1">
              Create Room
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
};

export default CreateRoom;
