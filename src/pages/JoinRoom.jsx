import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Input, Card } from '../components';
import { useRoom } from '../context';
import { generatePlayerId, saveSession } from '../utils';

const JoinRoom = () => {
  const navigate = useNavigate();
  const { joinRoom } = useRoom();
  const [roomCode, setRoomCode] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!roomCode.trim()) newErrors.roomCode = 'Room code is required';
    if (!playerName.trim()) newErrors.playerName = 'Player name is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const playerId = generatePlayerId();

    joinRoom({
      roomId: roomCode.toUpperCase(),
      roomName: `Room ${roomCode}`,
      host: { id: 'host_id', name: 'Host', isHost: true },
      players: [
        { id: 'host_id', name: 'Host', isHost: true },
        { id: playerId, name: playerName, isHost: false },
      ],
    });

    saveSession({ playerId, roomId: roomCode.toUpperCase(), playerName });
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
        Join Room
      </h2>
      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Room Code"
            placeholder="Enter 6-digit code"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
            error={errors.roomCode}
            maxLength={6}
          />
          <Input
            label="Your Name"
            placeholder="Enter your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            error={errors.playerName}
          />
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
              Join Room
            </Button>
          </div>
        </form>
      </Card>
    </motion.div>
  );
};

export default JoinRoom;
