import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BMICalculator() {
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [weightImperial, setWeightImperial] = useState<number>(154);
  const [heightFeet, setHeightFeet] = useState<number>(5);
  const [heightInches, setHeightInches] = useState<number>(7);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    let bmi: number;
    let weightKg: number;
    let heightCm: number;

    if (unit === 'metric') {
      weightKg = weight;
      heightCm = height;
      bmi = weightKg / ((heightCm / 100) * (heightCm / 100));
    } else {
      weightKg = weightImperial * 0.453592;
      const totalInches = heightFeet * 12 + heightInches;
      heightCm = totalInches * 2.54;
      bmi = weightKg / ((heightCm / 100) * (heightCm / 100));
    }

    let category = '';
    let color = '';

    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-400';
    } else if (bmi < 25) {
      category = 'Normal weight';
      color = 'text-green-400';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-400';
    } else {
      category = 'Obese';
      color = 'text-red-400';
    }

    setResult({
      bmi: bmi.toFixed(1),
      category,
      color,
      weightKg: weightKg.toFixed(1),
      heightCm: heightCm.toFixed(1)
    });
  }, [weight, height, unit, weightImperial, heightFeet, heightInches]);

  return (
    <CalculatorLayout
      title="BMI Calculator"
      description="Calculate your Body Mass Index and health category"
      icon="⚖️"
      results={result ? [
        { label: 'Your BMI', value: result.bmi, primary: true },
        { label: 'Category', value: result.category },
        { label: 'Weight', value: `${result.weightKg} kg` },
        { label: 'Height', value: `${result.heightCm} cm` },
      ] : []}
    >
      <div className="space-y-4">
        <div>
          <label className="label">Unit System</label>
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setUnit('metric')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                unit === 'metric'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Metric (kg/cm)
            </button>
            <button
              type="button"
              onClick={() => setUnit('imperial')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                unit === 'imperial'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
              }`}
            >
              Imperial (lbs/ft)
            </button>
          </div>
        </div>

        {unit === 'metric' ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="input-field"
                  placeholder="70"
                />
              </div>
              <div>
                <label className="label">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="input-field"
                  placeholder="170"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">Weight (lbs)</label>
                <input
                  type="number"
                  value={weightImperial}
                  onChange={(e) => setWeightImperial(Number(e.target.value))}
                  className="input-field"
                  placeholder="154"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Feet</label>
                  <input
                    type="number"
                    value={heightFeet}
                    onChange={(e) => setHeightFeet(Number(e.target.value))}
                    className="input-field"
                    placeholder="5"
                  />
                </div>
                <div>
                  <label className="label">Inches</label>
                  <input
                    type="number"
                    value={heightInches}
                    onChange={(e) => setHeightInches(Number(e.target.value))}
                    className="input-field"
                    placeholder="7"
                  />
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </CalculatorLayout>
  );
}