import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GlassCard, GameButton, MatchLengthSelector, WicketSelector, TimerSelector, NumberRangeSelector } from '../components';
import { useRoom } from '../context';

const MatchSettings = () => {
  const navigate = useNavigate();
  const { settings, updateSettings, matchType, players } = useRoom();

  const handleSaveSettings = () => {
    navigate(matchType === 'team' ? '/team-formation' : '/toss');
  };

  const handleBack = () => {
    navigate('/lobby');
  };

  const is1v1 = matchType === '1v1';
  const maxPlayers = is1v1 ? 2 : players.length;

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-8">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-black gradient-text mb-2">
            Match Settings
          </h1>
          <p className="text-gray-400">
            {is1v1 ? '1 vs 1 Mode' : 'Team Match Mode'}
          </p>
        </div>

        {/* Match Length Selector */}
        <MatchLengthSelector settings={settings} onChange={updateSettings} />

        {/* Wicket Selector */}
        <WicketSelector settings={settings} onChange={updateSettings} maxPlayers={maxPlayers} />

        {/* Timer Selector */}
        <TimerSelector settings={settings} onChange={updateSettings} />

        {/* Number Range Selector */}
        <NumberRangeSelector settings={settings} onChange={updateSettings} />

        {/* Action Buttons */}
        <div className="flex gap-4 pt-4">
          <GameButton
            variant="outline"
            className="flex-1"
            onClick={handleBack}
          >
            Back
          </GameButton>
          <GameButton
            variant="primary"
            className="flex-1"
            onClick={handleSaveSettings}
          >
            Save & Continue
          </GameButton>
        </div>
      </motion.div>
    </div>
  );
};

export default MatchSettings;
