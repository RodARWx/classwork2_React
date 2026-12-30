import { PageHeader } from '../components/PageHeader';
import FormModule from '../components/Form/FormModule';

/**
 * Form module page wrapping the validated FormModule with the unified header.
 */
export function FormPage() {
  return (
    <div className="min-h-screen transition-colors duration-200" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <PageHeader
        title="Formulario Validado"
        subtitle="Zod + React Hook Form / Formik"
      />

      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <div className="glass-card">
          <FormModule />
        </div>
      </main>
    </div>
  );
}
