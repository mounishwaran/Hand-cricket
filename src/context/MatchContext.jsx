import { createContext, useContext, useState, useCallback } from 'react';

const MatchContext = createContext(null);

export const MatchProvider = ({ children }) => {
  // Match state
  const [currentInnings, setCurrentInnings] = useState(0);
  const [battingTeam, setBattingTeam] = useState(null);
  const [bowlingTeam, setBowlingTeam] = useState(null);
  const [currentBatsman, setCurrentBatsman] = useState(null);
  const [currentBowler, setCurrentBowler] = useState(null);
  const [scores, setScores] = useState({});
  const [wickets, setWickets] = useState({});
  const [ballsBowled, setBallsBowled] = useState({});
  const [target, setTarget] = useState(null);
  const [timer, setTimer] = useState(5);
  const [ballHistory, setBallHistory] = useState([]);
  const [matchResult, setMatchResult] = useState(null);
  const [isMatchActive, setIsMatchActive] = useState(false);
  const [tossWinner, setTossWinner] = useState(null);
  const [tossChoice, setTossChoice] = useState(null);

  // Match methods
  const startMatch = useCallback(() => {
    setIsMatchActive(true);
  }, []);

  const endMatch = useCallback((result) => {
    setIsMatchActive(false);
    setMatchResult(result);
  }, []);

  const updateScore = useCallback((teamId, runs) => {
    setScores((prev) => ({
      ...prev,
      [teamId]: (prev[teamId] || 0) + runs,
    }));
  }, []);

  const updateWickets = useCallback((teamId) => {
    setWickets((prev) => ({
      ...prev,
      [teamId]: (prev[teamId] || 0) + 1,
    }));
  }, []);

  const updateBallsBowled = useCallback((teamId) => {
    setBallsBowled((prev) => ({
      ...prev,
      [teamId]: (prev[teamId] || 0) + 1,
    }));
  }, []);

  const addBallToHistory = useCallback((ballData) => {
    setBallHistory((prev) => [...prev, ballData]);
  }, []);

  const setInnings = useCallback((innings) => {
    setCurrentInnings(innings);
  }, []);

  const setBattingTeamId = useCallback((teamId) => {
    setBattingTeam(teamId);
  }, []);

  const setBowlingTeamId = useCallback((teamId) => {
    setBowlingTeam(teamId);
  }, []);

  const setCurrentBatsmanId = useCallback((playerId) => {
    setCurrentBatsman(playerId);
  }, []);

  const setCurrentBowlerId = useCallback((playerId) => {
    setCurrentBowler(playerId);
  }, []);

  const setTargetScore = useCallback((score) => {
    setTarget(score);
  }, []);

  const setTimerValue = useCallback((value) => {
    setTimer(value);
  }, []);

  const setTossResult = useCallback((winner, choice) => {
    setTossWinner(winner);
    setTossChoice(choice);
  }, []);

  const resetMatch = useCallback(() => {
    setCurrentInnings(0);
    setBattingTeam(null);
    setBowlingTeam(null);
    setCurrentBatsman(null);
    setCurrentBowler(null);
    setScores({});
    setWickets({});
    setBallsBowled({});
    setTarget(null);
    setTimer(5);
    setBallHistory([]);
    setMatchResult(null);
    setIsMatchActive(false);
    setTossWinner(null);
    setTossChoice(null);
  }, []);

  const value = {
    // State
    currentInnings,
    battingTeam,
    bowlingTeam,
    currentBatsman,
    currentBowler,
    scores,
    wickets,
    ballsBowled,
    target,
    timer,
    ballHistory,
    matchResult,
    isMatchActive,
    tossWinner,
    tossChoice,

    // Methods
    startMatch,
    endMatch,
    updateScore,
    updateWickets,
    updateBallsBowled,
    addBallToHistory,
    setInnings,
    setBattingTeamId,
    setBowlingTeamId,
    setCurrentBatsmanId,
    setCurrentBowlerId,
    setTargetScore,
    setTimerValue,
    setTossResult,
    resetMatch,
  };

  return <MatchContext.Provider value={value}>{children}</MatchContext.Provider>;
};

export const useMatch = () => {
  const context = useContext(MatchContext);
  if (!context) {
    throw new Error('useMatch must be used within a MatchProvider');
  }
  return context;
};
