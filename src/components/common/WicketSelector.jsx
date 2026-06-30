import { GlassCard } from './GlassCard';

const WicketSelector = ({ settings, onChange, maxPlayers = 2 }) => {
  const handleWicketChange = (wickets) => {
    onChange({ wickets });
  };

  return (
    <GlassCard className="p-6 space-y-4">
      <h3 className="text-xl font-bold text-white mb-4">Wickets</h3>
      
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 5].map((wicket) => (
          <button
            key={wicket}
            onClick={() => handleWicketChange(wicket)}
            disabled={wicket > maxPlayers}
            className={`
              p-4 rounded-2xl font-bold text-xl transition-all
              ${settings.wickets === wicket
                ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }
              ${wicket > maxPlayers ? 'opacity-30 cursor-not-allowed' : ''}
            `}
          >
            {wicket}
          </button>
        ))}
      </div>

      {settings.wickets > maxPlayers && (
        <p className="text-xs text-red-400 text-center">
          Wickets cannot exceed total players ({maxPlayers})
        </p>
      )}
    </GlassCard>
  );
};

export default WicketSelector;
