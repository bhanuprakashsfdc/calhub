import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function BMRCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [height, setHeight] = useState<number>(170);
  const [weight, setWeight] = useState<number>(70);
  const [activityLevel, setActivityLevel] = useState<number>(1.2);
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [formula, setFormula] = useState<'mifflin' | 'harris'>('mifflin');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (age <= 0 || height <= 0 || weight <= 0) {
      setResult(null);
      return;
    }

    let bmr = 0;
    let heightCm = height;
    let weightKg = weight;

    if (unit === 'imperial') {
      heightCm = height * 2.54;
      weightKg = weight * 0.453592;
    }

    if (formula === 'mifflin') {
      // Mifflin-St Jeor Equation (most accurate)
      if (gender === 'male') {
        bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) + 5;
      } else {
        bmr = (10 * weightKg) + (6.25 * heightCm) - (5 * age) - 161;
      }
    } else {
      // Harris-Benedict Equation (revised)
      if (gender === 'male') {
        bmr = 88.362 + (13.397 * weightKg) + (4.799 * heightCm) - (5.677 * age);
      } else {
        bmr = 447.593 + (9.247 * weightKg) + (3.098 * heightCm) - (4.330 * age);
      }
    }

    const tdee = bmr * activityLevel;

    // Calorie goals
    const mildWeightLoss = tdee - 250;
    const weightLoss = tdee - 500;
    const extremeWeightLoss = tdee - 1000;
    const mildWeightGain = tdee + 250;
    const weightGain = tdee + 500;
    const extremeWeightGain = tdee + 1000;

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      goals: {
        mildWeightLoss: Math.round(mildWeightLoss),
        weightLoss: Math.round(weightLoss),
        extremeWeightLoss: Math.max(1200, Math.round(extremeWeightLoss)),
        maintenance: Math.round(tdee),
        mildWeightGain: Math.round(mildWeightGain),
        weightGain: Math.round(weightGain),
        extremeWeightGain: Math.round(extremeWeightGain),
      },
    });
  }, [gender, age, height, weight, activityLevel, unit, formula]);

  const activityLevels = [
    { value: 1.2, label: 'Sedentary', desc: 'Little or no exercise' },
    { value: 1.375, label: 'Lightly Active', desc: 'Exercise 1-3 times/week' },
    { value: 1.55, label: 'Moderately Active', desc: 'Exercise 4-5 times/week' },
    { value: 1.725, label: 'Very Active', desc: 'Daily exercise or intense exercise 3-4 times/week' },
    { value: 1.9, label: 'Extremely Active', desc: 'Intense exercise 6-7 times/week' },
  ];

  return (
    <CalculatorLayout
      title="BMR Calculator"
      description="Calculate your Basal Metabolic Rate and daily calorie needs"
      icon="⚡"
      results={result ? [
        { label: 'Basal Metabolic Rate (BMR)', value: `${result.bmr} calories/day`, primary: true },
        { label: 'Total Daily Energy Expenditure (TDEE)', value: `${result.tdee} calories/day` },
        { label: 'Maintenance Calories', value: `${result.goals.maintenance} cal/day` },
        { label: 'Weight Loss (500 cal deficit)', value: `${result.goals.weightLoss} cal/day` },
        { label: 'Weight Gain (500 cal surplus)', value: `${result.goals.weightGain} cal/day` },
      ] : []}
    >
      <div className="mb-4">
        <label className="label">Unit System</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setUnit('metric')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              unit === 'metric' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Metric (kg, cm)
          </button>
          <button
            type="button"
            onClick={() => setUnit('imperial')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              unit === 'imperial' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Imperial (lbs, inches)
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
              gender === 'male' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Male
          </button>
          <button
            type="button"
            onClick={() => setGender('female')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              gender === 'female' ? 'bg-pink-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Female
          </button>
        </div>
      </div>

      <div className="mb-4">
        <label className="label">Formula</label>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => setFormula('mifflin')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              formula === 'mifflin' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Mifflin-St Jeor (Most Accurate)
          </button>
          <button
            type="button"
            onClick={() => setFormula('harris')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              formula === 'harris' ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            Harris-Benedict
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
          <label className="label">Weight ({unit === 'metric' ? 'kg' : 'lbs'})</label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(Math.max(20, Math.min(300, Number(e.target.value))))}
            className="input-field"
            placeholder={unit === 'metric' ? '70' : '154'}
            min="20"
            max="300"
          />
        </div>

        <div>
          <label className="label">Activity Level</label>
          <select
            value={activityLevel}
            onChange={(e) => setActivityLevel(Number(e.target.value))}
            className="input-field"
          >
            {activityLevels.map((level) => (
              <option key={level.value} value={level.value}>
                {level.label} - {level.desc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result && (
        <>
          {/* Calorie Goals */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Daily Calorie Goals
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Extreme Weight Loss</div>
                <div className="text-xl font-bold text-red-600 dark:text-red-400">{result.goals.extremeWeightLoss} cal</div>
                <div className="text-xs text-gray-500 mt-1">-1000 cal deficit</div>
              </div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weight Loss</div>
                <div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.goals.weightLoss} cal</div>
                <div className="text-xs text-gray-500 mt-1">-500 cal deficit</div>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Maintenance</div>
                <div className="text-xl font-bold text-green-600 dark:text-green-400">{result.goals.maintenance} cal</div>
                <div className="text-xs text-gray-500 mt-1">Maintain current weight</div>
              </div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Weight Gain</div>
                <div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.goals.weightGain} cal</div>
                <div className="text-xs text-gray-500 mt-1">+500 cal surplus</div>
              </div>
            </div>
          </div>

          {/* Formula Explanation */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              About BMR & TDEE
            </h3>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-3">
              <p>
                <strong>BMR (Basal Metabolic Rate)</strong> is the number of calories your body burns at rest to maintain basic physiological functions like breathing, circulation, and cell production.
              </p>
              <p>
                <strong>TDEE (Total Daily Energy Expenditure)</strong> is your BMR multiplied by your activity level. This represents the total calories you burn in a day including all activities.
              </p>
              <p>
                To lose weight, consume fewer calories than your TDEE. To gain weight, consume more. A deficit/surplus of 500 calories per day typically results in about 0.5 kg (1 lb) of weight loss/gain per week.
              </p>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}