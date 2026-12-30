import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, LogIn, User } from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';

function validateCredentials(username, password) {
  const errors = {};
  const trimmedUser = username.trim();

  if (!trimmedUser) {
    errors.username = 'Ingresa tu nombre de usuario.';
  } else if (trimmedUser.length < 3) {
    errors.username = 'El usuario debe tener al menos 3 caracteres.';
  }

  if (!password) {
    errors.password = 'Ingresa tu contraseña.';
  } else if (password.length < 4) {
    errors.password = 'La contraseña debe tener al menos 4 caracteres.';
  }

  return errors;
}

/**
 * Login page with credential validation, password visibility toggle,
 * and SPA redirection to the MainView dashboard.
 */
export function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateCredentials(username, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    onLogin(username.trim());
    navigate('/menu', { replace: true });
  };

  return (
    <div className="app-container">
      <motion.div
        className="glass-card mx-auto w-full max-w-md"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="mb-6">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-block rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-500">
              Classwork 2 — React
            </span>
            <ThemeToggle />
          </div>
          <h1 className="mt-3 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Iniciar Sesión
          </h1>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Accede al espacio de trabajo modular del equipo.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-user" className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Usuario
            </label>
            <div className="relative">
              <User
                size={17}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="login-user"
                type="text"
                autoComplete="username"
                placeholder="Tu nombre de usuario"
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  if (errors.username) {
                    setErrors((prev) => ({ ...prev, username: undefined }));
                  }
                }}
                className={`input-control pl-10 ${errors.username ? 'input-error' : ''}`}
              />
            </div>
            {errors.username && (
              <span className="error-text" role="alert">
                {errors.username}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="login-pass" className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Contraseña
            </label>
            <div className="relative">
              <Lock
                size={17}
                className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="login-pass"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
                className={`input-control pr-10 pl-10 ${errors.password ? 'input-error' : ''}`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            {errors.password && (
              <span className="error-text" role="alert">
                {errors.password}
              </span>
            )}
          </div>

          <button type="submit" className="btn btn-primary mt-2 w-full">
            <LogIn size={18} />
            Entrar al Menú
          </button>
        </form>
      </motion.div>
    </div>
  );
}
