import { Card } from '../common';

const RoomInfo = ({ roomId, roomName, host, playerCount, className = '' }) => {
  return (
    <Card className={className}>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white mb-2">{roomName}</h2>
        <div className="flex items-center justify-center gap-2 text-gray-300">
          <span className="bg-white/10 px-3 py-1 rounded-lg font-mono text-sm">
            Room: {roomId}
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-sm">{playerCount} Players</span>
        </div>
      </div>
    </Card>
  );
};

export default RoomInfo;
