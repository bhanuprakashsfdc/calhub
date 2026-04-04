import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

type CalculationType = 'voltage' | 'current' | 'resistance' | 'power';

export default function OhmsLawCalculator() {
  const [calcType, setCalcType] = useState<CalculationType>('voltage');
  const [voltage, setVoltage] = useState<number>(12);
  const [current, setCurrent] = useState<number>(2);
  const [resistance, setResistance] = useState<number>(6);
  const [power, setPower] = useState<number>(24);

  const result = useMemo(() => {
    if (calcType === 'voltage') {
      const v = current * resistance;
      const p = v * current;
      return { voltage: v, current, resistance, power: p };
    } else if (calcType === 'current') {
      const v = voltage;
      const i = voltage / resistance;
      const p = v * i;
      return { voltage: v, current: i, resistance, power: p };
    } else if (calcType === 'resistance') {
      const v = voltage;
      const i = current;
      const r = voltage / current;
      const p = v * i;
      return { voltage: v, current: i, resistance: r, power: p };
    } else {
      const v = Math.sqrt(power * resistance);
      const i = power / v;
      return { voltage: v, current: i, resistance, power };
    }
  }, [calcType, voltage, current, resistance, power]);

  return (
    <CalculatorLayout
      title="Ohm's Law Calculator"
      description="Calculate voltage, current, resistance, and power"
      icon="⚡"
      results={[
        { label: 'Voltage (V)', value: `${result.voltage.toFixed(2)} V`, primary: calcType === 'voltage' },
        { label: 'Current (I)', value: `${result.current.toFixed(2)} A` },
        { label: 'Resistance (R)', value: `${result.resistance.toFixed(2)} Ω` },
        { label: 'Power (P)', value: `${result.power.toFixed(2)} W` },
      ]}
    >
      <div className="mb-6">
        <label className="label">Calculate</label>
        <div className="flex flex-wrap gap-2">
          {(['voltage', 'current', 'resistance', 'power'] as CalculationType[]).map((type) => (
            <button
              key={type}
              onClick={() => setCalcType(type)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                calcType === type ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Voltage (V)</label>
          <input type="number" value={voltage} onChange={(e) => setVoltage(Number(e.target.value))} className="input-field" disabled={calcType === 'voltage'} />
        </div>
        <div>
          <label className="label">Current (A)</label>
          <input type="number" value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="input-field" disabled={calcType === 'current'} />
        </div>
        <div>
          <label className="label">Resistance (Ω)</label>
          <input type="number" value={resistance} onChange={(e) => setResistance(Number(e.target.value))} className="input-field" disabled={calcType === 'resistance'} />
        </div>
        <div>
          <label className="label">Power (W)</label>
          <input type="number" value={power} onChange={(e) => setPower(Number(e.target.value))} className="input-field" disabled={calcType === 'power'} />
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">Ohm's Law Formulas</h3>
        <div className="text-sm text-blue-700 space-y-1">
          <p>V = I × R</p>
          <p>I = V / R</p>
          <p>R = V / I</p>
          <p>P = V × I = I² × R = V² / R</p>
        </div>
      </div>
    </CalculatorLayout>
  );
}