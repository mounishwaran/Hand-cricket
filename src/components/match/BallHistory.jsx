import { Card } from '../common';

const BallHistory = ({ balls, onBallClick, className = '' }) => {
  return (
    <Card className={className}>
      <h3 className="text-lg font-bold text-white mb-3">Ball History</h3>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {balls.length === 0 ? (
          <p className="text-gray-400 text-sm">No balls yet</p>
        ) : (
          balls.map((ball, index) => (
            <button
              key={index}
              onClick={() => onBallClick && onBallClick(ball, index)}
              className={`
                flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all
                ${ball.batsman === ball.bowler
                  ? 'bg-red-500/30 text-red-400 hover:bg-red-500/40'
                  : 'bg-green-500/30 text-green-400 hover:bg-green-500/40'
                }
              `}
            >
              {ball.batsman === ball.bowler ? 'W' : ball.batsman}
            </button>
          ))
        )}
      </div>
    </Card>
  );
};

export default BallHistory;
