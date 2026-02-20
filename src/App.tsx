/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, X, Divide, RotateCcw, Equal } from 'lucide-react';

export default function App() {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculate = (op: string) => {
    const n1 = parseFloat(num1);
    const n2 = parseFloat(num2);

    if (isNaN(n1) || isNaN(n2)) {
      setError('Por favor, ingresa números válidos');
      setResult(null);
      return;
    }

    setError(null);
    setOperation(op);

    switch (op) {
      case '+':
        setResult(n1 + n2);
        break;
      case '-':
        setResult(n1 - n2);
        break;
      case '*':
        setResult(n1 * n2);
        break;
      case '/':
        if (n2 === 0) {
          setError('No se puede dividir por cero');
          setResult(null);
        } else {
          setResult(n1 / n2);
        }
        break;
      default:
        break;
    }
  };

  const reset = () => {
    setNum1('');
    setNum2('');
    setResult(null);
    setOperation(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 font-sans">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-zinc-200 overflow-hidden"
      >
        {/* Header */}
        <div className="bg-zinc-900 p-8 text-white">
          <h1 className="text-sm font-medium uppercase tracking-widest opacity-50 mb-1">Calculadora</h1>
          <div className="flex flex-col items-end justify-end h-24">
            <AnimatePresence mode="wait">
              {error ? (
                <motion.p 
                  key="error"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-red-400 text-sm font-medium"
                >
                  {error}
                </motion.p>
              ) : (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-end"
                >
                  <p className="text-zinc-500 text-sm h-6">
                    {operation ? `${num1} ${operation} ${num2}` : ''}
                  </p>
                  <p className="text-5xl font-light tracking-tighter">
                    {result !== null ? result.toLocaleString() : '0'}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Número 1</label>
              <input
                type="number"
                value={num1}
                onChange={(e) => setNum1(e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-100 border-none rounded-xl px-4 py-3 text-lg focus:ring-2 focus:ring-zinc-900 transition-all outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">Número 2</label>
              <input
                type="number"
                value={num2}
                onChange={(e) => setNum2(e.target.value)}
                placeholder="0"
                className="w-full bg-zinc-100 border-none rounded-xl px-4 py-3 text-lg focus:ring-2 focus:ring-zinc-900 transition-all outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <button
              onClick={() => calculate('+')}
              className="flex items-center justify-center aspect-square bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-2xl transition-colors group"
              title="Sumar"
            >
              <Plus className="w-6 h-6 group-active:scale-90 transition-transform" />
            </button>
            <button
              onClick={() => calculate('-')}
              className="flex items-center justify-center aspect-square bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-2xl transition-colors group"
              title="Restar"
            >
              <Minus className="w-6 h-6 group-active:scale-90 transition-transform" />
            </button>
            <button
              onClick={() => calculate('*')}
              className="flex items-center justify-center aspect-square bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-2xl transition-colors group"
              title="Multiplicar"
            >
              <X className="w-5 h-5 group-active:scale-90 transition-transform" />
            </button>
            <button
              onClick={() => calculate('/')}
              className="flex items-center justify-center aspect-square bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-2xl transition-colors group"
              title="Dividir"
            >
              <Divide className="w-6 h-6 group-active:scale-90 transition-transform" />
            </button>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex gap-3">
            <button
              onClick={reset}
              className="flex-1 flex items-center justify-center gap-2 py-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 font-medium rounded-2xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Reiniciar
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
