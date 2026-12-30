import { useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import SamsungCalculator from '../components/SamsungCalculator';

/**
 * Calculator module page with shared SPA navigation header and dark/light theme toggle.
 */
export function CalculatorPage() {
  const [theme, setTheme] = useState('dark');
  const isDark = theme === 'dark';

  const themeToggle = (
    <button
      type="button"
      onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-blue-500/60 hover:bg-slate-800 hover:text-white"
    >
      {isDark ? <Sun className="h-4 w-4 text-blue-400" /> : <Moon className="h-4 w-4 text-blue-400" />}
      {isDark ? 'Modo Claro' : 'Modo Oscuro'}
    </button>
  );

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-200 text-slate-900'
      }`}
    >
      <PageHeader
        title="Calculadora"
        subtitle="Samsung One UI + Historial + Conversor"
        rightSlot={themeToggle}
      />

      <main className="flex flex-col items-center justify-center px-4 py-8">
        <SamsungCalculator theme={theme} />
      </main>
    </div>
  );
}
