import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import GameLayout from '../layouts/GameLayout';
import { Home, CreateRoom, JoinRoom, Lobby, MatchSettings, TeamFormation, Toss, Match, Result } from '../pages';
import { RoomProvider } from '../context/RoomContext';
import { MatchProvider } from '../context/MatchContext';

const AppRoutes = () => {
  return (
    <RoomProvider>
      <MatchProvider>
        <BrowserRouter>
          <Routes>
            {/* Main Layout Routes */}
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="create-room" element={<CreateRoom />} />
              <Route path="join-room" element={<JoinRoom />} />
            </Route>

            {/* Game Layout Routes */}
            <Route path="/" element={<GameLayout />}>
              <Route path="lobby" element={<Lobby />} />
              <Route path="match-settings" element={<MatchSettings />} />
              <Route path="team-formation" element={<TeamFormation />} />
              <Route path="toss" element={<Toss />} />
              <Route path="match" element={<Match />} />
              <Route path="result" element={<Result />} />
            </Route>

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </MatchProvider>
    </RoomProvider>
  );
};

export default AppRoutes;
