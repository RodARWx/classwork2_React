/**
 * Presentational component that conditionally renders the sum result or validation error.
 */
export default function ResultDisplay({ result, error }) {
  if (error) {
    return (
      <div
        className="mt-5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm font-medium"
        style={{ color: 'var(--error-text)' }}
        role="alert"
      >
        {error}
      </div>
    );
  }

  if (result === null) {
    return null;
  }

  return (
    <div
      className="mt-5 flex items-center justify-between rounded-xl border border-blue-500/40 bg-blue-500/10 p-4"
      aria-live="polite"
    >
      <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Resultado</span>
      <span className="text-2xl font-bold text-blue-500">{result}</span>
    </div>
  );
}
