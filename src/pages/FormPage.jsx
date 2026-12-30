import { PageHeader } from '../components/PageHeader';
import FormModule from '../components/Form/FormModule';

/**
 * Form module page wrapping the validated FormModule with the unified header.
 */
export function FormPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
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
