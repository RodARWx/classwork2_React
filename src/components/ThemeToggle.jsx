import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * Compact global Dark/Light theme toggle button.
 */
export function ThemeToggle() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      className="theme-toggle-btn"
    >
      {isDark ? (
        <>
          <Sun className="h-4 w-4 text-blue-400" />
          <span className="hidden sm:inline">Claro</span>
        </>
      ) : (
        <>
          <Moon className="h-4 w-4 text-blue-600" />
          <span className="hidden sm:inline">Oscuro</span>
        </>
      )}
    </button>
  );
}
