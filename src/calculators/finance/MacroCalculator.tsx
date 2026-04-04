import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MacroCalculator() {
  const [calories, setCalories] = useState<number>(2000);
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');
  const [dietType, setDietType] = useState<'balanced' | 'lowcarb' | 'highcarb' | 'keto'>('balanced');
  const [weight, setWeight] = useState<number>(150);

  const result = useMemo(() => {
    let targetCalories = calories;
    if (goal === 'lose') targetCalories = calories - 500;
    else if (goal === 'gain') targetCalories = calories + 500;

    const macroRatios = {
      balanced: { protein: 0.30, carbs: 0.40, fat: 0.30 },
      lowcarb: { protein: 0.40, carbs: 0.20, fat: 0.40 },
      highcarb: { protein: 0.20, carbs: 0.55, fat: 0.25 },
      keto: { protein: 0.20, carbs: 0.05, fat: 0.75 },
    };

    const ratio = macroRatios[dietType];
    const proteinGrams = (targetCalories * ratio.protein) / 4;
    const carbsGrams = (targetCalories * ratio.carbs) / 4;
    const fatGrams = (targetCalories * ratio.fat) / 9;

    // Protein based on weight (0.8-1.2g per lb)
    const proteinByWeight = weight * 1.0;

    return {
      targetCalories,
      proteinGrams: Math.max(proteinGrams, proteinByWeight),
      carbsGrams,
      fatGrams,
      ratio,
      proteinByWeight
    };
  }, [calories, goal, dietType, weight]);

  return (
    <CalculatorLayout
      title="Macro Calculator"
      description="Calculate your daily macronutrient needs based on your goals"
      icon="🥗"
      results={[
        { label: 'Daily Calories', value: `${result.targetCalories} kcal`, primary: true },
        { label: 'Protein', value: `${Math.round(result.proteinGrams)}g` },
        { label: 'Carbs', value: `${Math.round(result.carbsGrams)}g` },
        { label: 'Fat', value: `${Math.round(result.fatGrams)}g` },
      ]}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Daily Calories</label><input type="number" value={calories} onChange={(e) => setCalories(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="2000" min="0" /></div>
        <div><label className="label">Weight (lbs)</label><input type="number" value={weight} onChange={(e) => setWeight(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="150" min="0" /></div>
        <div><label className="label">Goal</label><select value={goal} onChange={(e) => setGoal(e.target.value as 'lose' | 'maintain' | 'gain')} className="input-field"><option value="lose">Lose Weight</option><option value="maintain">Maintain</option><option value="gain">Gain Muscle</option></select></div>
        <div><label className="label">Diet Type</label><select value={dietType} onChange={(e) => setDietType(e.target.value as 'balanced' | 'lowcarb' | 'highcarb' | 'keto')} className="input-field"><option value="balanced">Balanced</option><option value="lowcarb">Low Carb</option><option value="highcarb">High Carb</option><option value="keto">Keto</option></select></div>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Macro Breakdown</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{Math.round(result.proteinGrams)}g</div>
            <div className="text-sm text-gray-500 mt-1">Protein ({Math.round(result.ratio.protein * 100)}%)</div>
            <div className="text-xs text-gray-400">{Math.round(result.proteinGrams * 4)} kcal</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{Math.round(result.carbsGrams)}g</div>
            <div className="text-sm text-gray-500 mt-1">Carbs ({Math.round(result.ratio.carbs * 100)}%)</div>
            <div className="text-xs text-gray-400">{Math.round(result.carbsGrams * 4)} kcal</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center">
            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{Math.round(result.fatGrams)}g</div>
            <div className="text-sm text-gray-500 mt-1">Fat ({Math.round(result.ratio.fat * 100)}%)</div>
            <div className="text-xs text-gray-400">{Math.round(result.fatGrams * 9)} kcal</div>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Macro Tips</h3>
        <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside space-y-1">
          <li>Protein: {Math.round(result.proteinByWeight)}g based on your weight ({weight} lbs × 1.0g/lb)</li>
          <li>Drink at least 8 glasses of water daily</li>
          <li>Spread protein intake evenly across meals for optimal absorption</li>
          <li>Adjust macros based on your energy levels and progress</li>
        </ul>
      </div>
    </CalculatorLayout>
  );
}