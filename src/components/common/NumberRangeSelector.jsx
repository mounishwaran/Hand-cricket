import { GlassCard } from './GlassCard';

const NumberRangeSelector = ({ settings, onChange }) => {
  const handleRangeChange = (min, max) => {
    onChange({ minNumber: min, maxNumber: max });
  };

  const ranges = [
    { min: 1, max: 6, label: '1-6' },
    { min: 0, max: 6, label: '0-6' },
    { min: 1, max: 10, label: '1-10' },
  ];

  return (
    <GlassCard className="p-6 space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Number Range</h3>
      
      <div className="grid grid-cols-1 gap-3">
        {ranges.map((range) => (
          <button
            key={range.label}
            onClick={() => handleRangeChange(range.min, range.max)}
            className={`
              p-4 rounded-2xl font-bold text-xl transition-all
              ${settings.minNumber === range.min && settings.maxNumber === range.max
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }
            `}
          >
            {range.label}
          </button>
        ))}
      </div>

      <div className="p-4 bg-white/5 rounded-2xl">
        <p className="text-center text-gray-300 text-sm">
          Current: {settings.minNumber} - {settings.maxNumber}
        </p>
      </div>
    </GlassCard>
  );
};

export default NumberRangeSelector;
