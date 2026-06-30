import { Modal, Button } from '../common';
import { BALLS_OPTIONS, WICKETS_OPTIONS, TIMER_OPTIONS } from '../../data/constants';

const SettingsModal = ({ isOpen, onClose, onConfirm, settings = {} }) => {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleUpdate = (key, value) => {
    setLocalSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleConfirm = () => {
    onConfirm(localSettings);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Match Settings" size="lg">
      <div className="space-y-6">
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">
            Balls per Innings
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {BALLS_OPTIONS.map((option) => (
              <button
                key={option.id}
                onClick={() => handleUpdate('balls', option.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  localSettings.balls === option.id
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
                onClick={() => handleUpdate('wickets', option.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  localSettings.wickets === option.id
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
                onClick={() => handleUpdate('timer', option.id)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  localSettings.timer === option.id
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-sm font-medium text-gray-300">
            Allow Substitutions
          </label>
          <button
            onClick={() => handleUpdate('substitution', !localSettings.substitution)}
            className={`w-12 h-6 rounded-full transition-all ${
              localSettings.substitution
                ? 'bg-gradient-to-r from-green-500 to-green-600'
                : 'bg-white/20'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                localSettings.substitution ? 'translate-x-6' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>

        <div className="flex gap-3 pt-4">
          <Button variant="outline" className="flex-1" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" className="flex-1" onClick={handleConfirm}>
            Save Settings
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SettingsModal;
