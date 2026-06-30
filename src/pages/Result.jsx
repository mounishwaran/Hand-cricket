import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components';
import { useRoom, useMatch } from '../context';
import { clearSession } from '../utils';

const Result = () => {
  const navigate = useNavigate();
  const { teams, resetRoom } = useRoom();
  const { matchResult, resetMatch } = useMatch();

  const handlePlayAgain = () => {
    resetMatch();
    navigate('/team-formation');
  };

  const handleExit = () => {
    resetRoom();
    resetMatch();
    clearSession();
    navigate('/');
  };

  const sortedTeams = [...teams].sort((a, b) => {
    const scoreA = matchResult?.scores[a.id] || 0;
    const scoreB = matchResult?.scores[b.id] || 0;
    return scoreB - scoreA;
  });

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto p-4"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="text-center mb-8"
      >
        <div className="text-6xl mb-4">🏆</div>
        <h2 className="text-4xl font-bold text-white mb-2">
          {matchResult?.winner?.name} Wins!
        </h2>
        <p className="text-xl text-gray-300">Match Complete</p>
      </motion.div>

      <Card className="mb-6">
        <h3 className="text-xl font-bold text-white mb-4 text-center">
          Final Rankings
        </h3>
        <div className="space-y-3">
          {sortedTeams.map((team, index) => {
            const score = matchResult?.scores[team.id] || 0;
            const medals = ['🥇', '🥈', '🥉'];
            return (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-center gap-4 p-4 rounded-xl ${
                  index === 0
                    ? 'bg-gradient-to-r from-yellow-500/30 to-yellow-600/30 border border-yellow-500/50'
                    : 'bg-white/5'
                }`}
              >
                <span className="text-3xl">{medals[index] || `#${index + 1}`}</span>
                <div className="flex-1">
                  <p className="text-lg font-bold text-white">{team.name}</p>
                  <p className="text-sm text-gray-400">{team.color}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-400">{score}</p>
                  <p className="text-sm text-gray-400">runs</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>

      <Card className="mb-6">
        <h3 className="text-lg font-bold text-white mb-3">Match Statistics</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <p className="text-2xl font-bold text-purple-400">
              {teams.length}
            </p>
            <p className="text-sm text-gray-400">Teams</p>
          </div>
          <div className="text-center p-3 bg-white/5 rounded-xl">
            <p className="text-2xl font-bold text-blue-400">
              {matchResult?.scores ? Object.keys(matchResult.scores).length : 0}
            </p>
            <p className="text-sm text-gray-400">Innings</p>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        <Button variant="primary" className="w-full" onClick={handlePlayAgain}>
          🔄 Play Again
        </Button>
        <Button variant="outline" className="w-full" onClick={handleExit}>
          🚪 Exit to Home
        </Button>
      </div>
    </motion.div>
  );
};

export default Result;
