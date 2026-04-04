import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function CalorieCalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(170);
  const [activityLevel, setActivityLevel] = useState<number>(1.2);
  const [goal, setGoal] = useState<'maintain' | 'lose' | 'gain'>('maintain');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr: number;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    // Calculate TDEE
    const tdee = bmr * activityLevel;

    // Adjust based on goal
    let targetCalories: number;
    let goalText: string;
    if (goal === 'lose') {
      targetCalories = tdee - 500;
      goalText = 'Weight Loss';
    } else if (goal === 'gain') {
      targetCalories = tdee + 500;
      goalText = 'Weight Gain';
    } else {
      targetCalories = tdee;
      goalText = 'Maintenance';
    }

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      targetCalories: Math.round(targetCalories),
      goal: goalText
    });
  }, [gender, age, weight, height, activityLevel, goal]);

  return (
    <CalculatorLayout
      title="Calorie Calculator"
      description="Calculate your daily calorie needs based on your goals"
      icon="🔥"
      results={result ? [
        { label: 'Daily Calories', value: `${result.targetCalories} kcal`, primary: true },
        { label: 'Goal', value: result.goal },
        { label: 'BMR', value: `${result.bmr} kcal` },
        { label: 'TDEE', value: `${result.tdee} kcal` },
      ] : []}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Gender</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setGender('male')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  gender === 'male'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                Male
              </button>
              <button
                type="button"
                onClick={() => setGender('female')}
                className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  gender === 'female'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                }`}
              >
                Female
              </button>
            </div>
          </div>
          <div>
            <label className="label">Goal</label>
            <select
              value={goal}
              onChange={(e) => setGoal(e.target.value as 'maintain' | 'lose' | 'gain')}
              className="input-field"
            >
              <option value="lose">Weight Loss</option>
              <option value="maintain">Maintenance</option>
              <option value="gain">Weight Gain</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="label">Age (years)</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="input-field"
              placeholder="30"
            />
          </div>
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

        <div>
          <label className="label">Activity Level</label>
          <select
            value={activityLevel}
            onChange={(e) => setActivityLevel(Number(e.target.value))}
            className="input-field"
          >
            <option value={1.2}>Sedentary (little or no exercise)</option>
            <option value={1.375}>Lightly active (1-3 days/week)</option>
            <option value={1.55}>Moderately active (3-5 days/week)</option>
            <option value={1.725}>Very active (6-7 days/week)</option>
            <option value={1.9}>Extra active (very hard exercise)</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}