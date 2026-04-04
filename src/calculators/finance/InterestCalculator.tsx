import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function InterestCalculator() {
  const [principal, setPrincipal] = useState<number>(10000);
  const [rate, setRate] = useState<number>(5);
  const [time, setTime] = useState<number>(5);
  const [compoundFrequency, setCompoundFrequency] = useState<number>(12);
  const [calculationType, setCalculationType] = useState<'simple' | 'compound'>('compound');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    let interest: number;
    let totalAmount: number;

    if (calculationType === 'simple') {
      interest = principal * (rate / 100) * time;
      totalAmount = principal + interest;
    } else {
      const n = compoundFrequency;
      const r = rate / 100;
      const t = time;
      totalAmount = principal * Math.pow(1 + r / n, n * t);
      interest = totalAmount - principal;
    }

    setResult({
      interest: interest,
      totalAmount: totalAmount,
      principal: principal,
      rate: rate,
      time: time
    });
  }, [principal, rate, time, compoundFrequency, calculationType]);

  return (
    <CalculatorLayout
      title="Interest Calculator"
      description="Calculate simple and compound interest on loans or savings"
      icon="📊"
      results={result ? [
        { label: 'Total Amount', value: `$${result.totalAmount.toFixed(2)}`, primary: true },
        { label: 'Interest Earned', value: `$${result.interest.toFixed(2)}` },
        { label: 'Principal', value: `$${result.principal.toFixed(2)}` },
        { label: 'Rate', value: `${result.rate}%` },
        { label: 'Time', value: `${result.time} years` },
      ] : []}
    >
      <div className="space-y-4">
        <div>
          <label className="label">Calculation Type</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setCalculationType('simple')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                calculationType === 'simple'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Simple Interest
            </button>
            <button
              type="button"
              onClick={() => setCalculationType('compound')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                calculationType === 'compound'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Compound Interest
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Principal Amount ($)</label>
            <input
              type="number"
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="input-field"
              placeholder="10000"
            />
          </div>
          <div>
            <label className="label">Interest Rate (%)</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="input-field"
              placeholder="5"
              step="0.1"
            />
          </div>
          <div>
            <label className="label">Time (Years)</label>
            <input
              type="number"
              value={time}
              onChange={(e) => setTime(Number(e.target.value))}
              className="input-field"
              placeholder="5"
            />
          </div>
          {calculationType === 'compound' && (
            <div>
              <label className="label">Compounding Frequency</label>
              <select
                value={compoundFrequency}
                onChange={(e) => setCompoundFrequency(Number(e.target.value))}
                className="input-field"
              >
                <option value={1}>Annually</option>
                <option value={2}>Semi-annually</option>
                <option value={4}>Quarterly</option>
                <option value={12}>Monthly</option>
                <option value={365}>Daily</option>
              </select>
            </div>
          )}
        </div>
      </div>
    </CalculatorLayout>
  );
}