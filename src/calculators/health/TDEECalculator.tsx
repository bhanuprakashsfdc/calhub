import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TDEECalculator() {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(30);
  const [weight, setWeight] = useState<number>(70);
  const [height, setHeight] = useState<number>(175);
  const [activityLevel, setActivityLevel] = useState<number>(1.55);

  const result = useMemo(() => {
    // Mifflin-St Jeor equation
    let bmr = 10 * weight + 6.25 * height - 5 * age;
    bmr += gender === 'male' ? 5 : -161;
    
    const tdee = bmr * activityLevel;
    const weightLoss = tdee - 500;
    const weightGain = tdee + 500;
    
    let activityName = 'Moderately Active';
    if (activityLevel === 1.2) activityName = 'Sedentary';
    else if (activityLevel === 1.375) activityName = 'Lightly Active';
    else if (activityLevel === 1.725) activityName = 'Very Active';
    else if (activityLevel === 1.9) activityName = 'Extremely Active';

    return { bmr, tdee, weightLoss, weightGain, activityName };
  }, [gender, age, weight, height, activityLevel]);

  return (
    <CalculatorLayout
      title="TDEE Calculator"
      description="Calculate Total Daily Energy Expenditure for weight management"
      icon="🔥"
      results={[
        { label: 'BMR', value: `${Math.round(result.bmr)} cal/day`, primary: false },
        { label: 'TDEE', value: `${Math.round(result.tdee)} cal/day`, primary: true },
        { label: 'Weight Loss', value: `${Math.round(result.weightLoss)} cal/day` },
        { label: 'Weight Gain', value: `${Math.round(result.weightGain)} cal/day` },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Gender</label><select value={gender} onChange={(e) => setGender(e.target.value as any)} className="input-field"><option value="male">Male</option><option value="female">Female</option></select></div>
        <div><label className="label">Age</label><input type="number" value={age} onChange={(e) => setAge(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="30" min="1" /></div>
        <div><label className="label">Weight (kg)</label><input type="number" value={weight} onChange={(e) => setWeight(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="70" min="1" /></div>
        <div><label className="label">Height (cm)</label><input type="number" value={height} onChange={(e) => setHeight(Math.max(1, Number(e.target.value)))} className="input-field" placeholder="175" min="1" /></div>
        <div className="col-span-2"><label className="label">Activity Level</label><select value={activityLevel} onChange={(e) => setActivityLevel(Number(e.target.value))} className="input-field"><option value="1.2">Sedentary (little/no exercise)</option><option value="1.375">Lightly Active (1-3 days/week)</option><option value="1.55">Moderately Active (3-5 days/week)</option><option value="1.725">Very Active (6-7 days/week)</option><option value="1.9">Extremely Active (physical job)</option></select></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Calorie Targets</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Weight Loss</div><div className="text-xl font-bold text-red-600 dark:text-red-400">{Math.round(result.weightLoss)} cal</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Maintenance</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{Math.round(result.tdee)} cal</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Weight Gain</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{Math.round(result.weightGain)} cal</div></div>
        </div>
      </div>
    </CalculatorLayout>
  );
}