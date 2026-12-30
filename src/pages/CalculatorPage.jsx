import { PageHeader } from '../components/PageHeader';
import SamsungCalculator from '../components/SamsungCalculator';
import { useTheme } from '../context/ThemeContext';

/**
 * Calculator module page connected to the global Dark/Light theme context.
 */
export function CalculatorPage() {
  const { theme } = useTheme();

  return (
    <div className="min-h-screen transition-colors duration-200" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <PageHeader
        title="Calculadora"
        subtitle="Samsung One UI + Historial + Conversor"
      />

      <main className="flex flex-col items-center justify-center px-4 py-8">
        <SamsungCalculator theme={theme} />
      </main>
    </div>
  );
}
