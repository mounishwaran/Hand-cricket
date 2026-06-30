import { Card } from '../common';

const PlayerInfo = ({
  batsman,
  bowler,
  batsmanTeam,
  bowlerTeam,
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="flex justify-between items-center">
        <div className="flex-1">
          <p className="text-xs text-gray-400 mb-1">Batsman</p>
          <p className="text-lg font-bold text-white">{batsman}</p>
          <p className="text-sm text-gray-400">{batsmanTeam}</p>
        </div>
        <div className="text-2xl text-gray-600">vs</div>
        <div className="flex-1 text-right">
          <p className="text-xs text-gray-400 mb-1">Bowler</p>
          <p className="text-lg font-bold text-white">{bowler}</p>
          <p className="text-sm text-gray-400">{bowlerTeam}</p>
        </div>
      </div>
    </Card>
  );
};

export default PlayerInfo;
