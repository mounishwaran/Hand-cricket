import { GlassCard } from './GlassCard';

const TimerSelector = ({ settings, onChange }) => {
  const handleTimerChange = (timer) => {
    onChange({ timer });
  };

  return (
    <GlassCard className="p-6 space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Timer</h3>
      
      <div className="grid grid-cols-3 gap-3">
        {[3, 5, 10].map((timer) => (
          <button
            key={timer}
            onClick={() => handleTimerChange(timer)}
            className={`
              p-4 rounded-2xl font-bold text-xl transition-all
              ${settings.timer === timer
                ? 'bg-gradient-to-r from-yellow-600 to-orange-600 text-white shadow-lg'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            {timer}s
          </button>
        ))}
      </div>

      {/* Highlighted Card Display */}
      <div className="p-4 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl border border-yellow-500/30">
        <p className="text-center text-white font-medium">
          Selected: {settings.timer} seconds
        </p>
      </div>
    </GlassCard>
  );
};

export default TimerSelector;
