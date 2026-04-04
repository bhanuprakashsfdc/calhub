import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function IdealWeightCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [heightFt, setHeightFt] = useState<number>(5);
  const [heightIn, setHeightIn] = useState<number>(9);
  const [frameSize, setFrameSize] = useState<'small' | 'medium' | 'large'>('medium');

  const result = useMemo(() => {
    const totalInches = heightFt * 12 + heightIn;
    
    if (totalInches < 60) return null;
    
    let baseWeight: number;
    if (gender === 'male') {
      baseWeight = 52 + 1.9 * (totalInches - 60);
    } else {
      baseWeight = 49 + 1.7 * (totalInches - 60);
    }

    const frameAdjustment = frameSize === 'small' ? -0.1 : frameSize === 'large' ? 0.1 : 0;
    const adjustedWeight = baseWeight * (1 + frameAdjustment);

    const baseWeightLbs = baseWeight * 2.20462;
    const adjustedWeightLbs = adjustedWeight * 2.20462;

    const heightM = totalInches * 0.0254;
    const bmiMinWeight = 18.5 * heightM * heightM;
    const bmiMaxWeight = 24.9 * heightM * heightM;

    return {
      robinsonKg: adjustedWeight.toFixed(1),
      robinsonLbs: adjustedWeightLbs.toFixed(1),
      baseWeightKg: baseWeight.toFixed(1),
      baseWeightLbs: baseWeightLbs.toFixed(1),
      bmiRangeKg: `${bmiMinWeight.toFixed(1)} - ${bmiMaxWeight.toFixed(1)}`,
      bmiRangeLbs: `${(bmiMinWeight * 2.20462).toFixed(1)} - ${(bmiMaxWeight * 2.20462).toFixed(1)}`,
      heightCm: (totalInches * 2.54).toFixed(1),
    };
  }, [gender, heightFt, heightIn, frameSize]);

  return (
    <CalculatorLayout
      title="Ideal Weight Calculator"
      description="Calculate your ideal body weight using the Robinson formula"
      icon="🎯"
      results={result ? [
        { label: 'Ideal Weight (Robinson)', value: `${result.robinsonKg} kg (${result.robinsonLbs} lbs)`, primary: true },
        { label: 'Healthy BMI Range', value: `${result.bmiRangeKg} kg` },
        { label: 'Healthy BMI Range (lbs)', value: `${result.bmiRangeLbs} lbs` },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Gender</label>
        <div className="flex gap-4">
          {(['male', 'female'] as const).map((g) => (
            <button
              key={g}
              onClick={() => setGender(g)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                gender === g ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="label">Frame Size</label>
        <div className="flex gap-4">
          {(['small', 'medium', 'large'] as const).map((size) => (
            <button
              key={size}
              onClick={() => setFrameSize(size)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                frameSize === size ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {size.charAt(0).toUpperCase() + size.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="label">Height</label>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label text-xs">Feet</label>
            <input
              type="number"
              value={heightFt}
              onChange={(e) => setHeightFt(Math.max(1, Math.min(8, Number(e.target.value))))}
              className="input-field"
              min="1"
              max="8"
            />
          </div>
          <div>
            <label className="label text-xs">Inches</label>
            <input
              type="number"
              value={heightIn}
              onChange={(e) => setHeightIn(Math.max(0, Math.min(11, Number(e.target.value))))}
              className="input-field"
              min="0"
              max="11"
            />
          </div>
        </div>
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Ideal Weight Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Robinson Formula</div>
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{result.robinsonKg} kg</div>
              <div className="text-sm text-gray-500 mt-1">{result.robinsonLbs} lbs</div>
            </div>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Healthy BMI Range</div>
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{result.bmiRangeKg} kg</div>
              <div className="text-sm text-gray-500 mt-1">{result.bmiRangeLbs} lbs</div>
            </div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}