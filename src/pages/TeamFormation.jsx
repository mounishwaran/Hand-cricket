import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components';
import { useRoom } from '../context';
import { splitTeams } from '../utils';

const TEAM_COLORS = ['🔵', '🔴', '🟢', '🟡', '🟣', '🟠', '⚪', '⚫'];

const TeamFormation = () => {
  const navigate = useNavigate();
  const { players, settings, setTeamsData, updateSettings } = useRoom();
  const [teamCount, setTeamCount] = useState(2);
  const [formationMode, setFormationMode] = useState('auto');
  const [formedTeams, setFormedTeams] = useState([]);

  const handleAutoSplit = () => {
    const teams = splitTeams(players, teamCount);
    const teamData = teams.map((teamPlayers, index) => ({
      id: `team_${index + 1}`,
      name: `Team ${index + 1}`,
      color: TEAM_COLORS[index],
      players: teamPlayers,
      captain: teamPlayers[0],
    }));
    setFormedTeams(teamData);
  };

  const handleConfirmTeams = () => {
    setTeamsData(formedTeams);
    navigate('/toss');
  };

  const handleBack = () => {
    navigate('/lobby');
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto p-4"
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Team Formation
      </h2>

      <Card className="mb-6">
        <div className="space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-300 mb-3 block">
              Number of Teams
            </label>
            <div className="grid grid-cols-4 gap-3">
              {[2, 3, 4, 8].map((count) => (
                <button
                  key={count}
                  onClick={() => setTeamCount(count)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    teamCount === count
                      ? 'bg-gradient-to-r from-green-500 to-green-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {count} Teams
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-300 mb-3 block">
              Formation Mode
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['auto', 'captain'].map((mode) => (
                <button
                  key={mode}
                  onClick={() => setFormationMode(mode)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all ${
                    formationMode === mode
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                      : 'bg-white/10 text-gray-300 hover:bg-white/20'
                  }`}
                >
                  {mode === 'auto' ? 'Auto Split' : 'Captain Pick'}
                </button>
              ))}
            </div>
          </div>

          <Button onClick={handleAutoSplit} className="w-full">
            Generate Teams
          </Button>
        </div>
      </Card>

      {formedTeams.length > 0 && (
        <Card className="mb-6">
          <h3 className="text-xl font-bold text-white mb-4">Teams</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {formedTeams.map((team, index) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/5 rounded-xl p-4"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{team.color}</span>
                  <h4 className="text-lg font-bold text-white">{team.name}</h4>
                </div>
                <div className="space-y-2">
                  {team.players.map((player) => (
                    <div
                      key={player.id}
                      className="flex items-center gap-2 text-sm text-gray-300"
                    >
                      <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-xs">
                        {player.name.charAt(0)}
                      </div>
                      <span>{player.name}</span>
                      {player.id === team.captain?.id && (
                        <span className="text-yellow-400">👑</span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      <div className="flex gap-3">
        <Button variant="outline" className="flex-1" onClick={handleBack}>
          Back
        </Button>
        <Button
          variant="primary"
          className="flex-1"
          onClick={handleConfirmTeams}
          disabled={formedTeams.length === 0}
        >
          Confirm & Continue
        </Button>
      </div>
    </motion.div>
  );
};

export default TeamFormation;
