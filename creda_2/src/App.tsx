import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './pages/AuthPage.tsx';
import DashboardPage from './pages/DashboardPage.tsx';

function App() {
  // Use React's state to manage if the user is authenticated.
  // We default to `true` for development, but now it can be changed.
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  // Create login and logout functions to change the state.
  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      <Routes>
        {/* The AuthPage now receives the login handler */}
        <Route path="/auth" element={<AuthPage onLogin={handleLogin} />} />

        {/* The DashboardPage now receives the logout handler */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <DashboardPage onLogout={handleLogout} />
            ) : (
              <Navigate to="/auth" />
            )
          }
        />

        {/* Default route redirects based on the authentication state */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? '/dashboard' : '/auth'} />}
        />
      </Routes>
    </Router>
  );
}

export default App;

