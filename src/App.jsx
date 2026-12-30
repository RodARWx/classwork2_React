import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LoginPage } from './pages/LoginPage';
import { MainViewPage } from './pages/MainViewPage';
import { SumPage } from './pages/SumPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { FormPage } from './pages/FormPage';
import { ApiExplorerPage } from './pages/ApiExplorerPage';

/**
 * Protected route wrapper that redirects unauthenticated users to /login.
 */
function ProtectedRoute({ user, children }) {
  if (!user) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

/**
 * Root application router connecting Login, MainView, Sum, Calculator, Form, and API Explorer.
 */
export function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
        <Route
          path="/login"
          element={
            user ? <Navigate to="/menu" replace /> : <LoginPage onLogin={handleLogin} />
          }
        />

        <Route
          path="/menu"
          element={
            <ProtectedRoute user={user}>
              <MainViewPage user={user} onLogout={handleLogout} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/sum"
          element={
            <ProtectedRoute user={user}>
              <SumPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/calculator"
          element={
            <ProtectedRoute user={user}>
              <CalculatorPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/form"
          element={
            <ProtectedRoute user={user}>
              <FormPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/api"
          element={
            <ProtectedRoute user={user}>
              <ApiExplorerPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to={user ? '/menu' : '/login'} replace />}
        />
      </Routes>
    </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
