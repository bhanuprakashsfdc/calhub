import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function MacroCalculator() {
  const [calories, setCalories] = useState<number>(2000);
  const [goal, setGoal] = useState<'lose' | 'maintain' | 'gain'>('maintain');

  const result = useMemo(() => {
    let protein, carbs, fat;
    if (goal === 'lose') { protein = (calories * 0.35) / 4; carbs = (calories * 0.35) / 4; fat = (calories * 0.30) / 9; }
    else if (goal === 'gain') { protein = (calories * 0.25) / 4; carbs = (calories * 0.50) / 4; fat = (calories * 0.25) / 9; }
    else { protein = (calories * 0.30) / 4; carbs = (calories * 0.40) / 4; fat = (calories * 0.30) / 9; }
    return { protein: Math.round(protein), carbs: Math.round(carbs), fat: Math.round(fat) };
  }, [calories, goal]);

  return (
    <CalculatorLayout
      title="Macro Calculator"
      description="Calculate daily macronutrient needs for weight goals"
      icon="🥗"
      results={[
        { label: 'Protein', value: `${result.protein}g`, primary: true },
        { label: 'Carbs', value: `${result.carbs}g` },
        { label: 'Fat', value: `${result.fat}g` },
      ]}
    >
      <div className="grid grid-cols-3 gap-4">
        <div><label className="label">Daily Calories</label><input type="number" value={calories} onChange={(e) => setCalories(Number(e.target.value))} className="input-field" /></div>
        <div><label className="label">Goal</label><select value={goal} onChange={(e) => setGoal(e.target.value as any)} className="input-field"><option value="lose">Lose</option><option value="maintain">Maintain</option><option value="gain">Gain</option></select></div>
      </div>
    </CalculatorLayout>
  );
}