import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  bmi: number;
  category: string;
  healthyWeightRange: string;
}

export default function AnorexicBMICalculator() {
  const [height, setHeight] = useState(170);
  const [weight, setWeight] = useState(65);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(7);
  const [weightLbs, setWeightLbs] = useState(143);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    let heightM, weightKg;
    
    if (unit === 'metric') {
      heightM = height / 100;
      weightKg = weight;
    } else {
      heightM = (heightFt * 12 + heightIn) * 0.0254;
      weightKg = weightLbs * 0.453592;
    }
    
    const bmi = weightKg / (heightM * heightM);
    let category = '';
    
    if (bmi < 15) {
      category = 'Very Severely Underweight';
    } else if (bmi < 16) {
      category = 'Severely Underweight';
    } else if (bmi < 18.5) {
      category = 'Underweight';
    } else if (bmi < 25) {
      category = 'Normal Weight';
    } else if (bmi < 30) {
      category = 'Overweight';
    } else {
      category = 'Obese';
    }
    
    const minHealthyWeight = 18.5 * heightM * heightM;
    const maxHealthyWeight = 24.9 * heightM * heightM;
    
    setResult({
      bmi,
      category,
      healthyWeightRange: `${minHealthyWeight.toFixed(1)} - ${maxHealthyWeight.toFixed(1)} kg`
    });
  }, [height, weight, unit, heightFt, heightIn, weightLbs]);

  return (
    <CalculatorLayout
      title="BMI Calculator (Anorexia Awareness)"
      description="Calculate your BMI with detailed categorization including severe underweight classifications. Use responsibly."
      icon="🏥"
      results={result ? [
        { label: 'Your BMI', value: result.bmi.toFixed(1), primary: true },
        { label: 'Category', value: result.category },
        { label: 'Healthy Weight Range', value: result.healthyWeightRange },
      ] : []}
    >
      <div className="mb-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg">
        <p className="text-sm text-yellow-800 dark:text-yellow-200">
          ⚠️ If you or someone you know is struggling with an eating disorder, please seek professional help.
        </p>
      </div>
      
      <div className="mb-4">
        <label className="label">Unit System</label>
        <div className="flex gap-2">
          <button
            type="button"
            className={`btn ${unit === 'metric' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setUnit('metric')}
          >
            Metric (kg/cm)
          </button>
          <button
            type="button"
            className={`btn ${unit === 'imperial' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setUnit('imperial')}
          >
            Imperial (lbs/ft)
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {unit === 'metric' ? (
          <>
            <div>
              <label className="label">Height (cm)</label>
              <input
                type="number"
                className="input-field"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                min="50"
                max="300"
              />
            </div>
            <div>
              <label className="label">Weight (kg)</label>
              <input
                type="number"
                className="input-field"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                min="10"
                max="500"
              />
            </div>
          </>
        ) : (
          <>
            <div>
              <label className="label">Height (ft/in)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  className="input-field"
                  value={heightFt}
                  onChange={(e) => setHeightFt(Number(e.target.value))}
                  min="1"
                  max="8"
                  placeholder="ft"
                />
                <input
                  type="number"
                  className="input-field"
                  value={heightIn}
                  onChange={(e) => setHeightIn(Number(e.target.value))}
                  min="0"
                  max="11"
                  placeholder="in"
                />
              </div>
            </div>
            <div>
              <label className="label">Weight (lbs)</label>
              <input
                type="number"
                className="input-field"
                value={weightLbs}
                onChange={(e) => setWeightLbs(Number(e.target.value))}
                min="20"
                max="1000"
              />
            </div>
          </>
        )}
      </div>
      
      <div className="mt-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">BMI Categories:</h4>
        <ul className="text-xs text-gray-600 dark:text-gray-400 space-y-1">
          <li>• Very Severely Underweight: {'<'} 15</li>
          <li>• Severely Underweight: 15 - 16</li>
          <li>• Underweight: 16 - 18.5</li>
          <li>• Normal Weight: 18.5 - 24.9</li>
          <li>• Overweight: 25 - 29.9</li>
          <li>• Obese: ≥ 30</li>
        </ul>
      </div>
    </CalculatorLayout>
  );
}