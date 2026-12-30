import { Calculator, RotateCcw } from 'lucide-react';

/**
 * Reusable action buttons for submitting and resetting the Sum form.
 */
export default function ActionButtons({ onClear, isClearDisabled }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <button type="submit" className="btn btn-primary flex-1">
        <Calculator className="h-4 w-4" />
        Calcular Suma
      </button>
      <button
        type="button"
        onClick={onClear}
        disabled={isClearDisabled}
        className="btn btn-secondary sm:w-auto"
      >
        <RotateCcw className="h-4 w-4" />
        Limpiar
      </button>
    </div>
  );
}
