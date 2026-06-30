import { Card } from '../common';

const ScoreBoard = ({
  battingTeam,
  bowlingTeam,
  score,
  wickets,
  ballsBowled,
  target,
  className = '',
}) => {
  return (
    <Card className={className}>
      <div className="flex justify-between items-center">
        <div className="text-center flex-1">
          <p className="text-xs text-gray-400 mb-1">Batting</p>
          <p className="text-lg font-bold text-white mb-1">{battingTeam}</p>
          <p className="text-3xl font-bold text-green-400">
            {score}/{wickets}
          </p>
          {target && (
            <p className="text-sm text-gray-400 mt-1">
              Target: {target}
            </p>
          )}
        </div>
        <div className="text-center flex-1">
          <p className="text-xs text-gray-400 mb-1">Bowling</p>
          <p className="text-lg font-bold text-white">{bowlingTeam}</p>
        </div>
      </div>
    </Card>
  );
};

export default ScoreBoard;
