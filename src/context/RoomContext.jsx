import { createContext, useContext, useState, useCallback } from 'react';

const RoomContext = createContext(null);

export const RoomProvider = ({ children }) => {
  // Room state
  const [roomId, setRoomId] = useState(null);
  const [roomName, setRoomName] = useState('');
  const [host, setHost] = useState(null);
  const [players, setPlayers] = useState([]);
  const [teams, setTeams] = useState([]);
  const [settings, setSettings] = useState({
    matchType: '1v1',
    matchLengthType: 'limited_balls',
    totalBalls: 6,
    totalOvers: 1,
    unlimited: false,
    wickets: 1,
    timer: 5,
    minNumber: 1,
    maxNumber: 6,
    substitution: false,
    matchMode: 'rotation',
    teamCount: 2,
    distributionMode: 'auto',
  });
  const [isHost, setIsHost] = useState(false);

  // Room methods
  const createRoom = useCallback((roomData) => {
    setRoomId(roomData.roomId);
    setRoomName(roomData.roomName);
    setHost(roomData.host);
    setPlayers([roomData.host]);
    setIsHost(true);
  }, []);

  const joinRoom = useCallback((roomData) => {
    setRoomId(roomData.roomId);
    setRoomName(roomData.roomName);
    setHost(roomData.host);
    setPlayers(roomData.players || []);
    setIsHost(false);
  }, []);

  const addPlayer = useCallback((player) => {
    setPlayers((prev) => [...prev, player]);
  }, []);

  const removePlayer = useCallback((playerId) => {
    setPlayers((prev) => prev.filter((p) => p.id !== playerId));
  }, []);

  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  }, []);

  const setTeamsData = useCallback((teamsData) => {
    setTeams(teamsData);
  }, []);

  const leaveRoom = useCallback(() => {
    setRoomId(null);
    setRoomName('');
    setHost(null);
    setPlayers([]);
    setTeams([]);
    setIsHost(false);
  }, []);

  const resetRoom = useCallback(() => {
    setRoomId(null);
    setRoomName('');
    setHost(null);
    setPlayers([]);
    setTeams([]);
    setSettings({
      matchType: '1v1',
      matchLengthType: 'limited_balls',
      totalBalls: 6,
      totalOvers: 1,
      unlimited: false,
      wickets: 1,
      timer: 5,
      minNumber: 1,
      maxNumber: 6,
      substitution: false,
      matchMode: 'rotation',
      teamCount: 2,
      distributionMode: 'auto',
    });
    setIsHost(false);
  }, []);

  const value = {
    // State
    roomId,
    roomName,
    host,
    players,
    teams,
    settings,
    isHost,

    // Methods
    createRoom,
    joinRoom,
    addPlayer,
    removePlayer,
    updateSettings,
    setTeamsData,
    leaveRoom,
    resetRoom,
  };

  return <RoomContext.Provider value={value}>{children}</RoomContext.Provider>;
};

export const useRoom = () => {
  const context = useContext(RoomContext);
  if (!context) {
    throw new Error('useRoom must be used within a RoomProvider');
  }
  return context;
};
