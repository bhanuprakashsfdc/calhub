import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BodyFatCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [height, setHeight] = useState<number>(170);
  const [neck, setNeck] = useState<number>(38);
  const [waist, setWaist] = useState<number>(86);
  const [hip, setHip] = useState<number>(100);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (age <= 0 || height <= 0 || neck <= 0 || waist <= 0) {
      setResult(null);
      return;
    }

    let bodyFat = 0;
    let category = '';
    let categoryColor = '';

    if (gender === 'male') {
      // US Navy Method for men
      bodyFat = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
      
      if (bodyFat < 2) {
        category = 'Essential Fat';
        categoryColor = 'text-blue-500';
      } else if (bodyFat < 6) {
        category = 'Athletes';
        categoryColor = 'text-green-500';
      } else if (bodyFat < 14) {
        category = 'Fitness';
        categoryColor = 'text-green-500';
      } else if (bodyFat < 18) {
        category = 'Average';
        categoryColor = 'text-yellow-500';
      } else if (bodyFat < 25) {
        category = 'Obese';
        categoryColor = 'text-orange-500';
      } else {
        category = 'Severely Obese';
        categoryColor = 'text-red-500';
      }
    } else {
      // US Navy Method for women
      if (hip <= 0) {
        setResult(null);
        return;
      }
      bodyFat = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387;
      
      if (bodyFat < 10) {
        category = 'Essential Fat';
        categoryColor = 'text-blue-500';
      } else if (bodyFat < 14) {
        category = 'Athletes';
        categoryColor = 'text-green-500';
      } else if (bodyFat < 21) {
        category = 'Fitness';
        categoryColor = 'text-green-500';
      } else if (bodyFat < 25) {
        category = 'Average';
        categoryColor = 'text-yellow-500';
      } else if (bodyFat < 32) {
        category = 'Obese';
        categoryColor = 'text-orange-500';
      } else {
        category = 'Severely Obese';
        categoryColor = 'text-red-500';
      }
    }

    // Calculate lean body mass
    const weightKg = unit === 'imperial' ? 70 : 70; // Default weight for calculation
    const fatMass = (bodyFat / 100) * weightKg;
    const leanMass = weightKg - fatMass;

    setResult({
      bodyFat: Math.max(0, Math.round(bodyFat * 10) / 10),
      category,
      categoryColor,
      leanMass: Math.round(leanMass * 10) / 10,
      fatMass: Math.round(fatMass * 10) / 10,
    });
  }, [gender, age, height, neck, waist, hip, unit]);


  return (
    <CalculatorLayout
      title="Body Fat Calculator"
      description="Estimate your body fat percentage using the US Navy Method"
      icon="💪"
      results={result ? [
        { label: 'Body Fat Percentage', value: `${result.bodyFat}%`, primary: true },
        { label: 'Category', value: result.category },
        { label: 'Lean Body Mass', value: `${result.leanMass} kg` },
        { label: 'Fat Mass', value: `${result.fatMass} kg` },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Unit System</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setUnit('metric')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              unit === 'metric'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Metric (cm)
          </button>
          <button
            type="button"
            onClick={() => setUnit('imperial')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              unit === 'imperial'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Imperial (inches)
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="label">Gender</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setGender('male')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              gender === 'male'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Male
          </button>
          <button
            type="button"
            onClick={() => setGender('female')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              gender === 'female'
                ? 'bg-pink-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Female
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Age (years)</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(Math.max(1, Math.min(120, Number(e.target.value))))}
            className="input-field"
            placeholder="30"
            min="1"
            max="120"
          />
        </div>

        <div>
          <label className="label">Height ({unit === 'metric' ? 'cm' : 'inches'})</label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(Math.max(50, Math.min(250, Number(e.target.value))))}
            className="input-field"
            placeholder={unit === 'metric' ? '170' : '67'}
            min="50"
            max="250"
          />
        </div>

        <div>
          <label className="label">Neck Circumference ({unit === 'metric' ? 'cm' : 'inches'})</label>
          <input
            type="number"
            value={neck}
            onChange={(e) => setNeck(Math.max(10, Math.min(100, Number(e.target.value))))}
            className="input-field"
            placeholder={unit === 'metric' ? '38' : '15'}
            min="10"
            max="100"
          />
          <p className="text-xs text-gray-500 mt-1">Measure just below the Adam's apple</p>
        </div>

        <div>
          <label className="label">Waist Circumference ({unit === 'metric' ? 'cm' : 'inches'})</label>
          <input
            type="number"
            value={waist}
            onChange={(e) => setWaist(Math.max(20, Math.min(200, Number(e.target.value))))}
            className="input-field"
            placeholder={unit === 'metric' ? '86' : '34'}
            min="20"
            max="200"
          />
          <p className="text-xs text-gray-500 mt-1">Measure at the narrowest point</p>
        </div>

        {gender === 'female' && (
          <div>
            <label className="label">Hip Circumference ({unit === 'metric' ? 'cm' : 'inches'})</label>
            <input
              type="number"
              value={hip}
              onChange={(e) => setHip(Math.max(30, Math.min(200, Number(e.target.value))))}
              className="input-field"
              placeholder={unit === 'metric' ? '100' : '39'}
              min="30"
              max="200"
            />
            <p className="text-xs text-gray-500 mt-1">Measure at the widest point</p>
          </div>
        )}
      </div>

      {result && (
        <>
          {/* Body Fat Category Chart */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Body Fat Categories
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-800">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                      {gender === 'male' ? 'Men' : 'Women'}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
                  <tr className={result.category === 'Essential Fat' ? 'bg-blue-50 dark:bg-blue-900/20' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Essential Fat</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {gender === 'male' ? '2-5%' : '10-13%'}
                    </td>
                  </tr>
                  <tr className={result.category === 'Athletes' ? 'bg-green-50 dark:bg-green-900/20' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Athletes</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {gender === 'male' ? '6-13%' : '14-20%'}
                    </td>
                  </tr>
                  <tr className={result.category === 'Fitness' ? 'bg-green-50 dark:bg-green-900/20' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Fitness</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {gender === 'male' ? '14-17%' : '21-24%'}
                    </td>
                  </tr>
                  <tr className={result.category === 'Average' ? 'bg-yellow-50 dark:bg-yellow-900/20' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Average</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {gender === 'male' ? '18-24%' : '25-31%'}
                    </td>
                  </tr>
                  <tr className={result.category === 'Obese' ? 'bg-orange-50 dark:bg-orange-900/20' : ''}>
                    <td className="px-4 py-3 text-sm text-gray-900 dark:text-white">Obese</td>
                    <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                      {gender === 'male' ? '25%+' : '32%+'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Visual Indicator */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Your Result
            </h3>
            <div className="text-center py-4">
              <div className={`text-5xl font-bold ${result.categoryColor} mb-2`}>
                {result.bodyFat}%
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                You are in the <span className={`font-semibold ${result.categoryColor}`}>{result.category}</span> category
              </p>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}