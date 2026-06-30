import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button, Card } from '../components';
import { useRoom, useMatch } from '../context';

const Match = () => {
  const navigate = useNavigate();
  const { teams, settings } = useRoom();
  const {
    battingTeam,
    bowlingTeam,
    setBattingTeamId,
    setBowlingTeamId,
    scores,
    wickets,
    ballsBowled,
    ballHistory,
    updateScore,
    updateWickets,
    updateBallsBowled,
    addBallToHistory,
    endMatch,
  } = useMatch();

  const [selectedNumber, setSelectedNumber] = useState(null);
  const [timer, setTimer] = useState(settings.timer);
  const [isRevealed, setIsRevealed] = useState(false);
  const [batsmanChoice, setBatsmanChoice] = useState(null);
  const [bowlerChoice, setBowlerChoice] = useState(null);

  useEffect(() => {
    if (teams.length >= 2 && !battingTeam && !bowlingTeam) {
      setBattingTeamId(teams[0].id);
      setBowlingTeamId(teams[1].id);
    }
  }, [teams, battingTeam, bowlingTeam, setBattingTeamId, setBowlingTeamId]);

  useEffect(() => {
    if (timer > 0 && !isRevealed) {
      const interval = setInterval(() => setTimer((t) => t - 1), 1000);
      return () => clearInterval(interval);
    } else if (timer === 0 && !isRevealed) {
      revealResult();
    }
  }, [timer, isRevealed]);

  const revealResult = () => {
    const batsmanNum = Math.floor(Math.random() * 6) + 1;
    const bowlerNum = Math.floor(Math.random() * 6) + 1;
    setBatsmanChoice(batsmanNum);
    setBowlerChoice(bowlerNum);
    setIsRevealed(true);

    if (batsmanNum === bowlerNum) {
      updateWickets(battingTeam);
    } else {
      updateScore(battingTeam, batsmanNum);
    }
    updateBallsBowled(battingTeam);
    addBallToHistory({ batsman: batsmanNum, bowler: bowlerNum });

    setTimeout(() => {
      setIsRevealed(false);
      setTimer(settings.timer);
      setBatsmanChoice(null);
      setBowlerChoice(null);
      setSelectedNumber(null);
    }, 2000);
  };

  const handleNumberSelect = (num) => {
    setSelectedNumber(num);
  };

  const handleEndMatch = () => {
    const winner = teams.reduce((prev, current) =>
      (scores[prev.id] || 0) > (scores[current.id] || 0) ? prev : current
    );
    endMatch({ winner, scores });
    navigate('/result');
  };

  const numberRange = Array.from(
    { length: settings.numberRange.max - settings.numberRange.min + 1 },
    (_, i) => settings.numberRange.min + i
  );

  const currentBattingTeam = teams.find((t) => t.id === battingTeam);
  const currentBowlingTeam = teams.find((t) => t.id === bowlingTeam);

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto p-4"
    >
      <Card className="mb-4">
        <div className="flex justify-between items-center">
          <div className="text-center">
            <p className="text-sm text-gray-400">Batting</p>
            <p className="text-xl font-bold text-white">
              {currentBattingTeam?.name}
            </p>
            <p className="text-3xl font-bold text-green-400">
              {scores[battingTeam] || 0}/{wickets[battingTeam] || 0}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400">Timer</p>
            <p className="text-4xl font-bold text-yellow-400">{timer}s</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-400">Bowling</p>
            <p className="text-xl font-bold text-white">
              {currentBowlingTeam?.name}
            </p>
          </div>
        </div>
      </Card>

      {isRevealed && (
        <Card className="mb-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20">
          <div className="text-center">
            <p className="text-lg text-white mb-2">Result</p>
            <div className="flex justify-center gap-8">
              <div>
                <p className="text-sm text-gray-400">Batsman</p>
                <p className="text-4xl font-bold text-green-400">{batsmanChoice}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Bowler</p>
                <p className="text-4xl font-bold text-red-400">{bowlerChoice}</p>
              </div>
            </div>
            <p className="text-2xl font-bold text-white mt-4">
              {batsmanChoice === bowlerChoice ? 'OUT! 🎯' : `+${batsmanChoice} RUNS`}
            </p>
          </div>
        </Card>
      )}

      <Card className="mb-4">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {numberRange.map((num) => (
            <motion.button
              key={num}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => handleNumberSelect(num)}
              disabled={isRevealed}
              className={`w-16 h-16 rounded-full text-2xl font-bold transition-all ${
                selectedNumber === num
                  ? 'bg-gradient-to-br from-green-500 to-green-600 text-white'
                  : 'bg-white/10 text-white hover:bg-white/20'
              } ${isRevealed ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {num}
            </motion.button>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h3 className="text-lg font-bold text-white mb-3">Ball History</h3>
        <div className="flex gap-2 overflow-x-auto pb-2">
          {ballHistory.map((ball, index) => (
            <div
              key={index}
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                ball.batsman === ball.bowler
                  ? 'bg-red-500/30 text-red-400'
                  : 'bg-green-500/30 text-green-400'
              }`}
            >
              {ball.batsman === ball.bowler ? 'W' : ball.batsman}
            </div>
          ))}
        </div>
      </Card>

      <Button variant="danger" className="w-full" onClick={handleEndMatch}>
        End Match
      </Button>
    </motion.div>
  );
};

export default Match;
