/**
 * Presentational component that conditionally renders the sum result or validation error.
 */
export default function ResultDisplay({ result, error }) {
  if (error) {
    return (
      <div
        className="mt-5 rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-sm font-medium text-rose-300"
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
      className="mt-5 flex items-center justify-between rounded-xl border border-blue-500/40 bg-blue-950/30 p-4"
      aria-live="polite"
    >
      <span className="text-sm font-medium text-slate-300">Resultado</span>
      <span className="text-2xl font-bold text-blue-400">{result}</span>
    </div>
  );
}
