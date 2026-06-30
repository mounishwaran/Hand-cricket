const SESSION_KEYS = {
  PLAYER_ID: 'hcr_player_id',
  ROOM_ID: 'hcr_room_id',
  PLAYER_NAME: 'hcr_player_name',
};

export const saveSession = (data) => {
  try {
    if (data.playerId) {
      localStorage.setItem(SESSION_KEYS.PLAYER_ID, data.playerId);
    }
    if (data.roomId) {
      localStorage.setItem(SESSION_KEYS.ROOM_ID, data.roomId);
    }
    if (data.playerName) {
      localStorage.setItem(SESSION_KEYS.PLAYER_NAME, data.playerName);
    }
  } catch (error) {
    console.error('Error saving session:', error);
  }
};

export const restoreSession = () => {
  try {
    const playerId = localStorage.getItem(SESSION_KEYS.PLAYER_ID);
    const roomId = localStorage.getItem(SESSION_KEYS.ROOM_ID);
    const playerName = localStorage.getItem(SESSION_KEYS.PLAYER_NAME);

    if (playerId || roomId || playerName) {
      return {
        playerId,
        roomId,
        playerName,
      };
    }
    return null;
  } catch (error) {
    console.error('Error restoring session:', error);
    return null;
  }
};

export const clearSession = () => {
  try {
    localStorage.removeItem(SESSION_KEYS.PLAYER_ID);
    localStorage.removeItem(SESSION_KEYS.ROOM_ID);
    localStorage.removeItem(SESSION_KEYS.PLAYER_NAME);
  } catch (error) {
    console.error('Error clearing session:', error);
  }
};
