import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MulchCalculator() {
  const [length, setLength] = useState<number>(20);
  const [width, setWidth] = useState<number>(10);
  const [depth, setDepth] = useState<number>(2);
  const [price, setPrice] = useState<number>(30);

  const result = useMemo(() => {
    const cubicFeet = length * width * (depth / 12);
    const bags = Math.ceil(cubicFeet / 2);
    const cost = (cubicFeet / 2) * price;
    
    return { cubicFeet: cubicFeet.toFixed(1), bags, cost: cost.toFixed(2) };
  }, [length, width, depth, price]);

  return (
    <CalculatorLayout
      title="Mulch Calculator"
      description="Calculate mulch needed for landscaping"
      icon="🍂"
      results={[
        { label: 'Cubic Feet', value: `${result.cubicFeet} ft³`, primary: true },
        { label: '2 cu ft Bags', value: `${result.bags} bags` },
        { label: 'Est. Cost', value: `$${result.cost}` },
      ]}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Length (ft)</label><input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Width (ft)</label><input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Depth (in)</label><input type="number" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Price/Bag ($)</label><input type="number" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="input-field" /></div>
      </div>
    </CalculatorLayout>
  );
}