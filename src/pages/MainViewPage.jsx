import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Calculator,
  ClipboardList,
  Globe,
  LogOut,
  Plus,
} from 'lucide-react';
import { ThemeToggle } from '../components/ThemeToggle';

const MENU_ITEMS = [
  {
    id: 'sum',
    title: 'Sum',
    description: 'Suma controlada de dos números con validación y limpieza.',
    route: '/sum',
    icon: Plus,
  },
  {
    id: 'calculator',
    title: 'Calculator',
    description: 'Calculadora Samsung One UI con historial y conversor.',
    route: '/calculator',
    icon: Calculator,
  },
  {
    id: 'form',
    title: 'Form',
    description: 'Formulario validado con Zod, React Hook Form y Formik.',
    route: '/form',
    icon: ClipboardList,
  },
  {
    id: 'api',
    title: 'API Explorer',
    description: 'Rick & Morty API con debounce, grid responsivo y modal.',
    route: '/api',
    icon: Globe,
  },
];

/**
 * Main navigation hub displaying all integrated team modules.
 */
export function MainViewPage({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogoutClick = () => {
    onLogout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="app-container">
      <motion.div
        className="glass-card w-full"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5" style={{ borderBottom: '1px solid var(--border-color)' }}>
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-blue-500">
              Sesión activa: {user}
            </span>
            <h1 className="mt-1 text-2xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Menú Principal
            </h1>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Selecciona cualquier módulo integrado para explorar su funcionamiento.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleLogoutClick}
              className="btn btn-secondary"
            >
              <LogOut size={16} />
              Cerrar sesión
            </button>
          </div>
        </div>

        <nav
          aria-label="Módulos de la aplicación"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.route)}
                style={{
                  backgroundColor: 'var(--bg-card-muted)',
                  borderColor: 'var(--border-color)',
                }}
                className="group flex cursor-pointer items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-500 transition group-hover:bg-blue-500/20">
                  <Icon size={22} />
                </span>

                <span className="flex-1">
                  <span className="block text-base font-bold group-hover:text-blue-500" style={{ color: 'var(--text-primary)' }}>
                    {item.title}
                  </span>
                  <span className="mt-0.5 block text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {item.description}
                  </span>
                </span>

                <ArrowRight
                  size={18}
                  className="shrink-0 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-blue-400"
                />
              </button>
            );
          })}
        </nav>
      </motion.div>
    </div>
  );
}
