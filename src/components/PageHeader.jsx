import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

/**
 * Reusable sticky page header shared across all module views.
 * Provides consistent "Volver al Menú" SPA navigation and module title hierarchy.
 *
 * @param {{ title: string, subtitle?: string, rightSlot?: import('react').ReactNode }} props
 */
export function PageHeader({ title, subtitle, rightSlot }) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/menu')}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-500/60 hover:bg-slate-800 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver al Menú
          </button>

          <div className="text-right lg:text-left">
            <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
              {title}
            </h1>
            {subtitle && <p className="text-xs text-slate-400">{subtitle}</p>}
          </div>
        </div>

        {rightSlot && <div className="w-full lg:w-auto">{rightSlot}</div>}
      </div>
    </header>
  );
}
