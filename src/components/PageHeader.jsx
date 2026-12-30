import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

/**
 * Reusable sticky page header shared across all module views.
 * Provides consistent "Volver al Menú" SPA navigation, global theme toggle,
 * and module title hierarchy.
 */
export function PageHeader({ title, subtitle, rightSlot }) {
  const navigate = useNavigate();

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="btn btn-secondary px-3.5 py-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Menú
          </button>

          <div className="text-right lg:text-left">
            <h1 className="text-lg font-bold tracking-tight sm:text-xl" style={{ color: 'var(--text-primary)' }}>
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                {subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="flex w-full items-center justify-end gap-3 lg:w-auto">
          {rightSlot && <div className="flex-1 lg:flex-initial">{rightSlot}</div>}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
