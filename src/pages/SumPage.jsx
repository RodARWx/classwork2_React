import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader } from '../components/PageHeader';
import NumberInput from '../components/Sum/NumberInput';
import ActionButtons from '../components/Sum/ActionButtons';
import ResultDisplay from '../components/Sum/ResultDisplay';

function calculateSum(a, b) {
  return a + b;
}

/**
 * Sum Calculator page integrated from feature/Sum into the unified design system.
 */
export function SumPage() {
  const [numberA, setNumberA] = useState('');
  const [numberB, setNumberB] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleNumberAChange = (value) => {
    setNumberA(value);
    setResult(null);
    setError('');
  };

  const handleNumberBChange = (value) => {
    setNumberB(value);
    setResult(null);
    setError('');
  };

  const handleCalculate = (event) => {
    event.preventDefault();

    if (numberA.trim() === '' || numberB.trim() === '') {
      setResult(null);
      setError('Por favor ingresa tanto el Número A como el Número B.');
      return;
    }

    const parsedA = Number(numberA);
    const parsedB = Number(numberB);

    if (Number.isNaN(parsedA) || Number.isNaN(parsedB)) {
      setResult(null);
      setError('Por favor ingresa valores numéricos válidos.');
      return;
    }

    setError('');
    setResult(calculateSum(parsedA, parsedB));
  };

  const handleClear = () => {
    setNumberA('');
    setNumberB('');
    setResult(null);
    setError('');
  };

  const isClearDisabled =
    numberA === '' && numberB === '' && result === null && error === '';

  return (
    <div className="min-h-screen transition-colors duration-200" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
      <PageHeader title="Sum Calculator" subtitle="Módulo de Suma Controlada" />

      <main className="mx-auto flex max-w-2xl px-4 py-10 sm:px-6">
        <motion.section
          className="glass-card w-full"
          aria-labelledby="sum-title"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <header className="mb-6">
            <h2 id="sum-title" className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Calculadora de Suma
            </h2>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Ingresa dos números para calcular su suma de forma reactiva.
            </p>
          </header>

          <form onSubmit={handleCalculate} noValidate className="flex flex-col gap-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <NumberInput
                id="number-a"
                label="Número A"
                value={numberA}
                onChange={handleNumberAChange}
                placeholder="0"
              />
              <NumberInput
                id="number-b"
                label="Número B"
                value={numberB}
                onChange={handleNumberBChange}
                placeholder="0"
              />
            </div>

            <ActionButtons onClear={handleClear} isClearDisabled={isClearDisabled} />
          </form>

          <ResultDisplay result={result} error={error} />
        </motion.section>
      </main>
    </div>
  );
}
