import { useState } from 'react';
import { motion } from 'framer-motion';
import { Modal, Button } from '../common';

const TossModal = ({ isOpen, onClose, onConfirm, teams = [] }) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState(null);
  const [choice, setChoice] = useState(null);

  const handleFlip = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const tossResult = Math.random() > 0.5 ? 'heads' : 'tails';
      setResult(tossResult);
      setIsFlipping(false);
    }, 2000);
  };

  const handleChoice = (selectedChoice) => {
    setChoice(selectedChoice);
    onConfirm({ result, choice: selectedChoice });
    setTimeout(() => {
      onClose();
      setResult(null);
      setChoice(null);
    }, 500);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Coin Toss" size="md">
      <div className="text-center">
        <motion.div
          className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center text-6xl shadow-2xl"
          animate={isFlipping ? { rotateY: 720 } : { rotateY: 0 }}
          transition={{ duration: 2 }}
        >
          {result ? (result === 'heads' ? '👑' : '🦅') : '🏏'}
        </motion.div>

        {!result && !isFlipping && (
          <Button onClick={handleFlip} size="lg">
            Flip Coin
          </Button>
        )}

        {isFlipping && (
          <p className="text-xl text-white font-bold animate-pulse">
            Flipping...
          </p>
        )}

        {result && !isFlipping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <p className="text-2xl font-bold text-white mb-2">
              {result === 'heads' ? '👑 Heads!' : '🦅 Tails!'}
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
                  disabled={choice !== null}
                >
                  🏏 Bat
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleChoice('bowl')}
                  disabled={choice !== null}
                >
                  🎯 Bowl
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </Modal>
  );
};

export default TossModal;
