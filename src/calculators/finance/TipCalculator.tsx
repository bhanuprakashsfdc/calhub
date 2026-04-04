import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState<number>(50);
  const [tipPercent, setTipPercent] = useState<number>(15);
  const [splitCount, setSplitCount] = useState<number>(1);
  const [customTip, setCustomTip] = useState<number>(0);

  const result = useMemo(() => {
    const effectiveTip = customTip > 0 ? customTip : tipPercent;
    const tipAmount = billAmount * (effectiveTip / 100);
    const totalAmount = billAmount + tipAmount;
    const perPerson = totalAmount / splitCount;
    
    return { tipAmount, totalAmount, perPerson };
  }, [billAmount, tipPercent, splitCount, customTip]);

  const presets = [10, 15, 18, 20, 25];

  return (
    <CalculatorLayout
      title="Tip Calculator"
      description="Calculate tip amount and split the bill"
      icon="🍽️"
      results={[
        { label: 'Total', value: `$${result.totalAmount.toFixed(2)}`, primary: true },
        { label: 'Tip', value: `$${result.tipAmount.toFixed(2)}` },
        { label: 'Per Person', value: `$${result.perPerson.toFixed(2)}` },
      ]}
    >
      <div className="space-y-4">
        <div><label className="label">Bill Amount ($)</label><input type="number" value={billAmount} onChange={(e) => setBillAmount(Number(e.target.value))} className="input-field" /></div>
        
        <div>
          <label className="label">Tip %</label>
          <div className="flex gap-2 mb-2">
            {presets.map(p => (
              <button key={p} onClick={() => { setTipPercent(p); setCustomTip(0); }} className={`px-3 py-1 rounded ${tipPercent === p ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>{p}%</button>
            ))}
          </div>
          <input type="number" value={customTip || tipPercent} onChange={(e) => setCustomTip(Number(e.target.value))} className="input-field" placeholder="Custom tip %" />
        </div>

        <div><label className="label">Split Between</label><div className="flex items-center gap-4"><button onClick={() => setSplitCount(Math.max(1, splitCount - 1))} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">-</button><span>{splitCount}</span><button onClick={() => setSplitCount(splitCount + 1)} className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded">+</button></div></div>
      </div>
    </CalculatorLayout>
  );
}