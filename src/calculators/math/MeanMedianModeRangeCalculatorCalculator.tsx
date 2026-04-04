import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MeanMedianModeRangeCalculatorCalculator() {
  const [value1, setValue1] = useState<number>(0);
  const [value2, setValue2] = useState<number>(0);

  const result = useMemo(() => {
    // TODO: Implement Mean, Median, Mode, Range Calculator calculation logic
    const calculated = value1 + value2;
    return { calculated };
  }, [value1, value2]);

  return (
    <CalculatorLayout
      title="Mean, Median, Mode, Range Calculator"
      description="Calculate all basic statistical measures"
      icon="📐"
      results={[
        { label: 'Result', value: result.calculated.toFixed(2), primary: true },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Value 1</label><input type="number" value={value1} onChange={(e) => setValue1(Number(e.target.value))} className="input-field" placeholder="0" /></div>
        <div><label className="label">Value 2</label><input type="number" value={value2} onChange={(e) => setValue2(Number(e.target.value))} className="input-field" placeholder="0" /></div>
      </div>
    </CalculatorLayout>
  );
}
