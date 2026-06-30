import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button, Card } from '../components';
import { useRoom, useMatch } from '../context';

const Toss = () => {
  const navigate = useNavigate();
  const { teams } = useRoom();
  const { setTossResult } = useMatch();
  const [isFlipping, setIsFlipping] = useState(false);
  const [tossResult, setTossResultState] = useState(null);
  const [selectedChoice, setSelectedChoice] = useState(null);

  const handleFlipCoin = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const result = Math.random() > 0.5 ? 'heads' : 'tails';
      setTossResultState(result);
      setIsFlipping(false);
    }, 2000);
  };

  const handleChoice = (choice) => {
    setSelectedChoice(choice);
    setTossResult(teams[0].id, choice);
    setTimeout(() => navigate('/match'), 1000);
  };

  const handleBack = () => {
    navigate('/team-formation');
  };

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-md mx-auto p-4"
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Coin Toss
      </h2>

      <Card className="mb-6">
        <div className="text-center">
          <motion.div
            className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-6xl shadow-2xl"
            animate={isFlipping ? { rotateY: 720 } : { rotateY: 0 }}
            transition={{ duration: 2 }}
          >
            {tossResult ? (tossResult === 'heads' ? '👑' : '🦅') : '🏏'}
          </motion.div>

          {!tossResult && !isFlipping && (
            <Button onClick={handleFlipCoin} size="lg">
              Flip Coin
            </Button>
          )}

          {isFlipping && (
            <p className="text-xl text-white font-bold animate-pulse">
              Flipping...
            </p>
          )}

          <AnimatePresence>
            {tossResult && !isFlipping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6"
              >
                <p className="text-2xl font-bold text-white mb-2">
 {tossResult === 'heads' ? '👑 Heads!' : '🦅 Tails!'}
                </p>
                <p className="text-gray-300 mb-4">
                  {teams[0]?.name} won the toss!
                </p>

                <div className="space-y-3">
                  <p className="text-sm text-gray-400">Choose to:</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="primary"
                      onClick={() => handleChoice('bat')}
                      disabled={selectedChoice !== null}
                    >
                      🏏 Bat
                    </Button>
                    <Button
                      variant="secondary"
                      onClick={() => handleChoice('bowl')}
                      disabled={selectedChoice !== null}
                    >
                      🎯 Bowl
                    </Button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Card>

      {!tossResult && (
        <Button variant="outline" className="w-full" onClick={handleBack}>
          Back
        </Button>
      )}
    </motion.div>
  );
};

export default Toss;
