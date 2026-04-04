import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DueDateCalculator() {
  const [lmpDate, setLmpDate] = useState<string>('');
  const [cycleLength, setCycleLength] = useState<number>(28);

  const result = useMemo(() => {
    if (!lmpDate) return null;
    
    const lmp = new Date(lmpDate);
    const cycleAdjustment = cycleLength - 28;
    
    // Naegele's rule: LMP + 280 days (40 weeks) + cycle adjustment
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280 + cycleAdjustment);
    
    // Calculate conception date (approximately 14 days after LMP for 28-day cycle)
    const conceptionDate = new Date(lmp);
    conceptionDate.setDate(conceptionDate.getDate() + 14 + cycleAdjustment);
    
    // Calculate current week
    const today = new Date();
    const daysSinceLMP = Math.floor((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const weeksPregnant = Math.floor(daysSinceLMP / 7);
    const daysPregnant = daysSinceLMP % 7;
    
    // Calculate trimester
    let trimester;
    if (weeksPregnant < 13) trimester = 'First Trimester';
    else if (weeksPregnant < 27) trimester = 'Second Trimester';
    else trimester = 'Third Trimester';
    
    // Calculate days until due date
    const daysUntilDue = Math.floor((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    return {
      dueDate: dueDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
      conceptionDate: conceptionDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      weeksPregnant,
      daysPregnant,
      trimester,
      daysUntilDue,
      lmp: lmp.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
    };
  }, [lmpDate, cycleLength]);

  return (
    <CalculatorLayout
      title="Due Date Calculator"
      description="Calculate your pregnancy due date based on your last menstrual period"
      icon="👶"
      results={result ? [
        { label: 'Estimated Due Date', value: result.dueDate, primary: true },
        { label: 'Weeks Pregnant', value: `${result.weeksPregnant}w ${result.daysPregnant}d` },
        { label: 'Trimester', value: result.trimester },
        { label: 'Days Until Due', value: `${result.daysUntilDue} days` },
      ] : [
        { label: 'Due Date', value: 'Enter LMP date', primary: true },
      ]}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div><label className="label">First Day of Last Period</label><input type="date" value={lmpDate} onChange={(e) => setLmpDate(e.target.value)} className="input-field" /></div>
        <div><label className="label">Average Cycle Length (Days)</label><input type="number" value={cycleLength} onChange={(e) => setCycleLength(Math.max(20, Math.min(45, Number(e.target.value))))} className="input-field" placeholder="28" min="20" max="45" /></div>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Pregnancy Timeline</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Last Period</div><div className="text-lg font-bold">{result.lmp}</div></div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Conception (Approx)</div><div className="text-lg font-bold text-blue-600 dark:text-blue-400">{result.conceptionDate}</div></div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Due Date</div><div className="text-lg font-bold text-green-600 dark:text-green-400">{result.dueDate}</div></div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Current Status</div><div className="text-lg font-bold text-orange-600 dark:text-orange-400">{result.weeksPregnant}w {result.daysPregnant}d</div></div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Pregnancy Progress</h3>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
              <div className="bg-blue-500 h-4 rounded-full transition-all" style={{ width: `${Math.min(100, (result.weeksPregnant / 40) * 100)}%` }}></div>
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-500">
              <span>Week 0</span>
              <span>Week 20</span>
              <span>Week 40</span>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 About Your Due Date</h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              Your estimated due date is calculated using Naegele's rule, which adds 280 days (40 weeks) to the first day of your last menstrual period. Only about 5% of babies are born on their exact due date. Most babies arrive within 2 weeks before or after this date.
            </p>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}