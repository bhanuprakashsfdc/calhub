import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function GravelCalculator() {
  const [length, setLength] = useState<number>(50);
  const [width, setWidth] = useState<number>(20);
  const [depth, setDepth] = useState<number>(2);
  const [price, setPrice] = useState<number>(40);

  const result = useMemo(() => {
    const cubicFeet = length * width * (depth / 12);
    const cubicYards = cubicFeet / 27;
    const tons = cubicYards * 1.4;
    const cost = tons * price;
    
    return { cubicFeet: cubicFeet.toFixed(1), cubicYards: cubicYards.toFixed(2), tons: tons.toFixed(2), cost: cost.toFixed(2) };
  }, [length, width, depth, price]);

  return (
    <CalculatorLayout
      title="Gravel Calculator"
      description="Calculate gravel needed for projects"
      icon="🪨"
      results={[
        { label: 'Cubic Yards', value: `${result.cubicYards} yd³`, primary: true },
        { label: 'Cubic Feet', value: `${result.cubicFeet} ft³` },
        { label: 'Tons', value: `${result.tons} tons` },
        { label: 'Est. Cost', value: `$${result.cost}` },
      ]}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Length (ft)</label><input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Width (ft)</label><input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Depth (in)</label><input type="number" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Price/Ton ($)</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="input-field" /></div>
      </div>
    </CalculatorLayout>
  );
}