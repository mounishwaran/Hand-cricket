import { GlassCard } from './GlassCard';

const MatchLengthSelector = ({ settings, onChange }) => {
  const handleTypeChange = (type) => {
    onChange({ matchLengthType: type });
  };

  const handleBallsChange = (balls) => {
    onChange({ totalBalls: balls, totalOvers: Math.ceil(balls / 6) });
  };

  const handleOversChange = (overs) => {
    onChange({ totalOvers: overs, totalBalls: overs * 6 });
  };

  const handleUnlimitedToggle = (unlimited) => {
    onChange({ unlimited });
  };

  return (
    <GlassCard className="p-6 space-y-6">
      <h3 className="text-xl font-bold text-white mb-4">Match Length</h3>
      
      {/* Match Length Type */}
      <div className="space-y-3">
        <p className="text-sm text-gray-400 font-medium">Match Length Type</p>
        <div className="grid grid-cols-1 gap-3">
          {[
            { id: 'limited_balls', label: 'Limited Balls' },
            { id: 'overs', label: 'Overs' },
            { id: 'unlimited', label: 'Unlimited Match' },
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => handleTypeChange(type.id)}
              className={`
                p-4 rounded-2xl text-left font-medium transition-all
                ${settings.matchLengthType === type.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }
              `}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Limited Balls Options */}
      {settings.matchLengthType === 'limited_balls' && (
        <div className="space-y-3">
          <p className="text-sm text-gray-400 font-medium">Limited Balls</p>
          <div className="grid grid-cols-2 gap-3">
            {[6, 12, 30].map((balls) => (
              <button
                key={balls}
                onClick={() => handleBallsChange(balls)}
                className={`
                  p-4 rounded-2xl font-bold text-xl transition-all
                  ${settings.totalBalls === balls
                    ? 'bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }
                `}
              >
                {balls}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Overs Options */}
      {settings.matchLengthType === 'overs' && (
        <div className="space-y-3">
          <p className="text-sm text-gray-400 font-medium">Overs</p>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 5].map((overs) => (
              <button
                key={overs}
                onClick={() => handleOversChange(overs)}
                className={`
                  p-4 rounded-2xl font-bold text-xl transition-all
                  ${settings.totalOvers === overs
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }
                `}
              >
                {overs} Over{overs > 1 ? 's' : ''}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-500 text-center">
            = {settings.totalOvers * 6} Balls
          </p>
        </div>
      )}

      {/* Unlimited Info */}
      {settings.matchLengthType === 'unlimited' && (
        <div className="p-4 bg-white/5 rounded-2xl">
          <p className="text-gray-300 text-sm text-center">
            Unlimited until all wickets are down
          </p>
        </div>
      )}
    </GlassCard>
  );
};

export default MatchLengthSelector;
