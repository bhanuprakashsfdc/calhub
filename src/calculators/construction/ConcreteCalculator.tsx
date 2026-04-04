import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ConcreteCalculator() {
  const [length, setLength] = useState<number>(10);
  const [width, setWidth] = useState<number>(10);
  const [depth, setDepth] = useState<number>(4);
  const [bags, setBags] = useState<number>(60);

  const result = useMemo(() => {
    const cubicFeet = length * width * (depth / 12);
    const cubicYards = cubicFeet / 27;
    const bags60lb = cubicFeet / 0.45;
    const bags80lb = cubicFeet / 0.6;
    
    return { cubicFeet: cubicFeet.toFixed(2), cubicYards: cubicYards.toFixed(2), bags60lb: Math.ceil(bags60lb), bags80lb: Math.ceil(bags80lb) };
  }, [length, width, depth]);

  return (
    <CalculatorLayout
      title="Concrete Calculator"
      description="Calculate concrete needed for slabs and footings"
      icon="🧱"
      results={[
        { label: 'Cubic Feet', value: `${result.cubicFeet} ft³`, primary: true },
        { label: 'Cubic Yards', value: `${result.cubicYards} yd³` },
        { label: '60lb Bags', value: `${result.bags60lb} bags` },
        { label: '80lb Bags', value: `${result.bags80lb} bags` },
      ]}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Length (ft)</label><input type="number" value={length} onChange={(e) => setLength(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Width (ft)</label><input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Depth (in)</label><input type="number" value={depth} onChange={(e) => setDepth(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Price/Bag ($)</label><input type="number" value={bags} onChange={(e) => setBags(Number(e.target.value))} className="input-field" /></div>
      </div>
    </CalculatorLayout>
  );
}