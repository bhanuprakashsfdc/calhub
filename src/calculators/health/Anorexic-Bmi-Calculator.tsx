import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function AnorexicBMICalculator() {
  const [height, setHeight] = useState(165);
  const [weight, setWeight] = useState(45);
  const [gender, setGender] = useState('female');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [height, weight, gender]);

  const calculate = () => {
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    const healthyMin = 18.5 * heightM * heightM;
    const healthyMax = 24.9 * heightM * heightM;

    let category = '';
    let riskLevel = '';

    if (bmi < 15) {
      category = 'Severe Thinness';
      riskLevel = 'Critical - Immediate medical attention required';
    } else if (bmi < 16) {
      category = 'Very Severe Thinness';
      riskLevel = 'Very High - Urgent medical care needed';
    } else if (bmi < 17) {
      category = 'Severe Thinness';
      riskLevel = 'High - Medical supervision recommended';
    } else if (bmi < 18.5) {
      category = 'Underweight';
      riskLevel = 'Moderate - Consult healthcare provider';
    } else if (bmi < 25) {
      category = 'Normal';
      riskLevel = 'Low - Healthy weight range';
    } else {
      category = 'Overweight';
      riskLevel = 'Increased health risks';
    }

    setResult({
      bmi,
      category,
      riskLevel,
      healthyMin,
      healthyMax,
      weightToGain: Math.max(0, healthyMin - weight),
    });
  };

  return (
    <CalculatorLayout
      title="Anorexic BMI Calculator"
      description="Calculate BMI and assess risk levels for eating disorders"
      icon="⚠️"
      results={result ? [
        { label: 'BMI', value: result.bmi.toFixed(1), primary: true },
        { label: 'Category', value: result.category },
        { label: 'Risk Level', value: result.riskLevel },
        { label: 'Healthy Weight Range', value: `${result.healthyMin.toFixed(1)} - ${result.healthyMax.toFixed(1)} kg` },
        { label: 'Weight to Reach Healthy Min', value: `${result.weightToGain.toFixed(1)} kg` },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Height (cm)</label>
          <input type="number" className="input-field" value={height} onChange={(e) => setHeight(Number(e.target.value))} min="50" max="300" />
        </div>
        <div>
          <label className="label">Weight (kg)</label>
          <input type="number" className="input-field" value={weight} onChange={(e) => setWeight(Number(e.target.value))} min="20" max="500" />
        </div>
        <div>
          <label className="label">Gender</label>
          <select className="input-field" value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
      </div>
      <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
        <p className="text-sm text-red-700 dark:text-red-300">
          ⚠️ <strong>Important:</strong> This calculator is for informational purposes only. If you or someone you know is struggling with an eating disorder, please seek professional medical help immediately.
        </p>
      </div>
    </CalculatorLayout>
  );
}