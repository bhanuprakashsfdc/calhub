import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  us: string;
  uk: string;
  eu: string;
  cm: string;
  jp: string;
}

export default function ShoeSizeConverter() {
  const [size, setSize] = useState(9);
  const [system, setSystem] = useState<'us' | 'uk' | 'eu' | 'cm'>('us');
  const [gender, setGender] = useState<'men' | 'women'>('men');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let usSize = size;
    
    // Convert to US size first
    if (system === 'uk') {
      usSize = size + (gender === 'men' ? 1 : 2);
    } else if (system === 'eu') {
      usSize = (size - 33) * 2 / 3 + 1;
    } else if (system === 'cm') {
      usSize = (size - 22) * 3 + 1;
    }
    
    // Convert from US to all systems
    const ukSize = usSize - (gender === 'men' ? 1 : 2);
    const euSize = (usSize - 1) * 3 / 2 + 33;
    const cmSize = (usSize - 1) / 3 + 22;
    const jpSize = cmSize;
    
    setResult({
      us: usSize.toFixed(1),
      uk: ukSize.toFixed(1),
      eu: euSize.toFixed(1),
      cm: cmSize.toFixed(1),
      jp: jpSize.toFixed(1)
    });
  }, [size, system, gender]);

  return (
    <CalculatorLayout
      title="Shoe Size Converter"
      description="Convert shoe sizes between US, UK, EU, and centimeter measurements."
      icon="👟"
      results={result ? [
        { label: 'US Size', value: result.us, primary: true },
        { label: 'UK Size', value: result.uk },
        { label: 'EU Size', value: result.eu },
        { label: 'CM', value: `${result.cm} cm` },
        { label: 'JP Size', value: result.jp },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Gender</label>
          <select
            className="input-field"
            value={gender}
            onChange={(e) => setGender(e.target.value as typeof gender)}
          >
            <option value="men">Men</option>
            <option value="women">Women</option>
          </select>
        </div>
        <div>
          <label className="label">Size System</label>
          <select
            className="input-field"
            value={system}
            onChange={(e) => setSystem(e.target.value as typeof system)}
          >
            <option value="us">US</option>
            <option value="uk">UK</option>
            <option value="eu">EU</option>
            <option value="cm">CM</option>
          </select>
        </div>
        <div>
          <label className="label">Your Size</label>
          <input
            type="number"
            className="input-field"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            step="0.5"
            min="1"
            max="20"
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}