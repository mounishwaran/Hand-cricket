import { useState, useEffect } from 'react';
import { restoreSession, clearSession } from '../utils';

export default function useReconnection(onReconnect = null) {
  const [hasSession, setHasSession] = useState(false);
  const [sessionData, setSessionData] = useState(null);

  useEffect(() => {
    const session = restoreSession();
    if (session) {
      setHasSession(true);
      setSessionData(session);
    }
  }, []);

  const handleReconnect = () => {
    if (sessionData && onReconnect) {
      onReconnect(sessionData);
    }
  };

  const handleDismiss = () => {
    clearSession();
    setHasSession(false);
    setSessionData(null);
  };

  return { hasSession, sessionData, handleReconnect, handleDismiss };
}
