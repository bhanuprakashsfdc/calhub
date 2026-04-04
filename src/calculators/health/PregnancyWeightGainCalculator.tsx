import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PregnancyWeightGainCalculator() {
  const [prePregnancyWeight, setPrePregnancyWeight] = useState<number>(140);
  const [height, setHeight] = useState<number>(65);
  const [currentWeight, setCurrentWeight] = useState<number>(155);
  const [weeksPregnant, setWeeksPregnant] = useState<number>(20);
  const [isTwins, setIsTwins] = useState<boolean>(false);

  const result = useMemo(() => {
    const heightInches = height;
    const heightMeters = heightInches * 0.0254;
    const weightKg = prePregnancyWeight * 0.453592;
    const bmi = weightKg / (heightMeters * heightMeters);
    
    let bmiCategory, recommendedGain, recommendedGainRate;
    
    if (isTwins) {
      if (bmi < 18.5) {
        bmiCategory = 'Underweight';
        recommendedGain = '50-62 lbs';
        recommendedGainRate = '1.5 lbs/week (2nd & 3rd trimester)';
      } else if (bmi < 25) {
        bmiCategory = 'Normal weight';
        recommendedGain = '37-54 lbs';
        recommendedGainRate = '1.25 lbs/week (2nd & 3rd trimester)';
      } else if (bmi < 30) {
        bmiCategory = 'Overweight';
        recommendedGain = '31-50 lbs';
        recommendedGainRate = '1 lbs/week (2nd & 3rd trimester)';
      } else {
        bmiCategory = 'Obese';
        recommendedGain = '25-42 lbs';
        recommendedGainRate = '0.75 lbs/week (2nd & 3rd trimester)';
      }
    } else {
      if (bmi < 18.5) {
        bmiCategory = 'Underweight';
        recommendedGain = '28-40 lbs';
        recommendedGainRate = '1 lb/week (2nd & 3rd trimester)';
      } else if (bmi < 25) {
        bmiCategory = 'Normal weight';
        recommendedGain = '25-35 lbs';
        recommendedGainRate = '1 lb/week (2nd & 3rd trimester)';
      } else if (bmi < 30) {
        bmiCategory = 'Overweight';
        recommendedGain = '15-25 lbs';
        recommendedGainRate = '0.6 lbs/week (2nd & 3rd trimester)';
      } else {
        bmiCategory = 'Obese';
        recommendedGain = '11-20 lbs';
        recommendedGainRate = '0.5 lbs/week (2nd & 3rd trimester)';
      }
    }
    
    const weightGained = currentWeight - prePregnancyWeight;
    const weeksRemaining = 40 - weeksPregnant;
    
    return { bmi: bmi.toFixed(1), bmiCategory, recommendedGain, recommendedGainRate, weightGained, weeksRemaining };
  }, [prePregnancyWeight, height, currentWeight, weeksPregnant, isTwins]);

  return (
    <CalculatorLayout
      title="Pregnancy Weight Gain Calculator"
      description="Track healthy weight gain during pregnancy based on your BMI"
      icon="🤰"
      results={[
        { label: 'Your BMI', value: result.bmi, primary: true },
        { label: 'BMI Category', value: result.bmiCategory },
        { label: 'Recommended Gain', value: result.recommendedGain },
        { label: 'Weight Gained So Far', value: `${result.weightGained.toFixed(1)} lbs` },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div><label className="label">Pre-Pregnancy Weight (lbs)</label><input type="number" value={prePregnancyWeight} onChange={(e) => setPrePregnancyWeight(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="140" min="0" /></div>
        <div><label className="label">Height (inches)</label><input type="number" value={height} onChange={(e) => setHeight(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="65" min="0" /></div>
        <div><label className="label">Current Weight (lbs)</label><input type="number" value={currentWeight} onChange={(e) => setCurrentWeight(Math.max(0, Number(e.target.value)))} className="input-field" placeholder="155" min="0" /></div>
        <div><label className="label">Weeks Pregnant</label><input type="number" value={weeksPregnant} onChange={(e) => setWeeksPregnant(Math.max(0, Math.min(42, Number(e.target.value))))} className="input-field" placeholder="20" min="0" max="42" /></div>
      </div>

      <div className="mt-4">
        <label className="flex items-center space-x-2">
          <input type="checkbox" checked={isTwins} onChange={(e) => setIsTwins(e.target.checked)} className="rounded" />
          <span className="text-sm text-gray-700 dark:text-gray-300">Carrying twins/multiples</span>
        </label>
      </div>

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Recommendations</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">BMI Category</div><div className="text-xl font-bold">{result.bmiCategory}</div></div>
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Recommended Total Gain</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{result.recommendedGain}</div></div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Recommended Rate</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.recommendedGainRate}</div></div>
          <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4"><div className="text-sm text-gray-500 mb-1">Weeks Remaining</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">{result.weeksRemaining}</div></div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Important Note</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          These are general guidelines. Always consult with your healthcare provider about your specific weight gain goals during pregnancy. Individual needs may vary based on your health status and pregnancy progression.
        </p>
      </div>
    </CalculatorLayout>
  );
}