import { Card } from '../common';
import { BALLS_OPTIONS, WICKETS_OPTIONS, TIMER_OPTIONS, MATCH_MODES } from '../../data/constants';

const MatchSettings = ({ settings, onChange, isHost = true, className = '' }) => {
  if (!isHost) return null;

  return (
    <Card className={className}>
      <h3 className="text-xl font-bold text-white mb-4">Match Settings</h3>
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            Balls per Innings
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {BALLS_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => onChange({ balls: option.id })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  settings.balls === option.id
                    ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            Wickets
          </label>
          <div className="grid grid-cols-3 gap-2">
            {WICKETS_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => onChange({ wickets: option.id })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  settings.wickets === option.id
                    ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            Timer (seconds)
          </label>
          <div className="grid grid-cols-3 gap-2">
            {TIMER_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => onChange({ timer: option.id })}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  settings.timer === option.id
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            Match Mode
          </label>
          <div className="space-y-2">
            {MATCH_MODES.map((mode) => (
              <button
                key={mode.id}
                onClick={() => onChange({ matchMode: mode.id })}
                className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                  settings.matchMode === mode.id
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                <p className="font-medium">{mode.label}</p>
                <p className="text-xs opacity-75">{mode.description}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Allow Substitutions
          </label>
          <button
            onClick={() => onChange({ substitution: !settings.substitution })}
            className={`w-12 h-6 rounded-full transition-all ${
              settings.substitution
                ? 'bg-gradient-to-r from-green-500 to-green-600'
                : 'bg-white/20'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                settings.substitution ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </div>
    </Card>
  );
};

export default MatchSettings;
