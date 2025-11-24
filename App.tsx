
import { ReactNode } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StoreProvider, useStore } from './context/Store';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { Arena } from './pages/Arena';
import { Wallet } from './pages/Wallet';
import { Profile } from './pages/Profile';
import { GameRoom } from './pages/GameRoom';
import { GameBrowser } from './pages/GameBrowser';
import { PlayMemory } from './pages/PlayMemory';
import { PlayRush } from './pages/PlayRush';
import { Support } from './pages/Support';
import { Leaderboard } from './pages/Leaderboard';
import { Rank } from './pages/Rank';
import { Events } from './pages/Events';

const PrivateRoute = ({ children }: { children?: ReactNode }) => {
  const { isAuthenticated } = useStore();
  // Redirect to Landing if not authenticated
  return isAuthenticated ? <>{children}</> : <Navigate to="/landing" />;
};

const AppContent = () => {
  return (
    <Routes>
      <Route path="/landing" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Layout>
              <Arena />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/wallet"
        element={
          <PrivateRoute>
            <Layout>
              <Wallet />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Layout>
              <Profile />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/support"
        element={
          <PrivateRoute>
            <Layout>
              <Support />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/leaderboard"
        element={
          <PrivateRoute>
            <Layout>
              <Leaderboard />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/rank"
        element={
          <PrivateRoute>
            <Layout>
              <Rank />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/events"
        element={
          <PrivateRoute>
            <Layout>
              <Events />
            </Layout>
          </PrivateRoute>
        }
      />
      {/* Route for browsing rooms of a specific game */}
      <Route
        path="/lobby/:gameType"
        element={
          <PrivateRoute>
            <Layout>
              <GameBrowser />
            </Layout>
          </PrivateRoute>
        }
      />
      {/* Route for the Waiting Room */}
      <Route
        path="/room"
        element={
          <PrivateRoute>
            <Layout>
              <GameRoom />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/play/match"
        element={
          <PrivateRoute>
            <Layout>
              <PlayMemory />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route
        path="/play/rush"
        element={
          <PrivateRoute>
            <Layout>
              <PlayRush />
            </Layout>
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

const App = () => {
  return (
    <StoreProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </StoreProvider>
  );
};

export default App;
