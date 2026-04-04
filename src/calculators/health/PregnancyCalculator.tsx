import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function PregnancyCalculator() {
  const [lastPeriodDate, setLastPeriodDate] = useState<string>('');
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    if (!lastPeriodDate || cycleLength <= 0) {
      setResult(null);
      return;
    }

    const lmp = new Date(lastPeriodDate);
    const today = new Date();

    // Calculate conception date (approximately 14 days after LMP for 28-day cycle)
    const ovulationOffset = cycleLength - 14;
    const conceptionDate = new Date(lmp);
    conceptionDate.setDate(conceptionDate.getDate() + ovulationOffset);

    // Calculate due date (280 days / 40 weeks from LMP - Naegele's rule)
    const dueDate = new Date(lmp);
    dueDate.setDate(dueDate.getDate() + 280);

    // Calculate current pregnancy progress
    const daysPregnant = Math.floor((today.getTime() - lmp.getTime()) / (1000 * 60 * 60 * 24));
    const weeksPregnant = Math.floor(daysPregnant / 7);
    const daysRemaining = daysPregnant % 7;

    // Calculate trimester
    let trimester = 1;
    let trimesterInfo = 'First Trimester (Weeks 1-12)';
    if (weeksPregnant >= 13 && weeksPregnant <= 27) {
      trimester = 2;
      trimesterInfo = 'Second Trimester (Weeks 13-27)';
    } else if (weeksPregnant >= 28) {
      trimester = 3;
      trimesterInfo = 'Third Trimester (Weeks 28-40+)';
    }

    // Calculate days until due date
    const daysUntilDue = Math.ceil((dueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    // Calculate percentage complete
    const percentageComplete = Math.min(100, Math.round((daysPregnant / 280) * 100));

    // Key milestones
    const milestones = [
      { week: 12, label: 'End of First Trimester', date: addWeeks(lmp, 12) },
      { week: 20, label: 'Halfway Point / Anatomy Scan', date: addWeeks(lmp, 20) },
      { week: 24, label: 'Viability Milestone', date: addWeeks(lmp, 24) },
      { week: 28, label: 'Start of Third Trimester', date: addWeeks(lmp, 28) },
      { week: 37, label: 'Full Term Begins', date: addWeeks(lmp, 37) },
      { week: 40, label: 'Due Date', date: dueDate },
    ];

    setResult({
      dueDate,
      conceptionDate,
      weeksPregnant,
      daysRemaining,
      trimester,
      trimesterInfo,
      daysUntilDue,
      percentageComplete,
      milestones,
      today,
    });
  }, [lastPeriodDate, cycleLength]);

  function addWeeks(date: Date, weeks: number): Date {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + weeks * 7);
    return newDate;
  }

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <CalculatorLayout
      title="Pregnancy Calculator"
      description="Calculate your due date and track your pregnancy progress"
      icon="🤰"
      results={result ? [
        { label: 'Estimated Due Date', value: formatDate(result.dueDate), primary: true },
        { label: 'Current Pregnancy', value: `${result.weeksPregnant} weeks, ${result.daysRemaining} days` },
        { label: 'Trimester', value: result.trimesterInfo },
        { label: 'Days Until Due Date', value: `${result.daysUntilDue} days` },
        { label: 'Conception Date (Estimated)', value: formatDate(result.conceptionDate) },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">First Day of Last Period</label>
          <input
            type="date"
            value={lastPeriodDate}
            onChange={(e) => setLastPeriodDate(e.target.value)}
            className="input-field"
          />
        </div>

        <div>
          <label className="label">Average Cycle Length (Days)</label>
          <input
            type="number"
            value={cycleLength}
            onChange={(e) => setCycleLength(Math.max(20, Math.min(45, Number(e.target.value))))}
            className="input-field"
            placeholder="28"
            min="20"
            max="45"
          />
          <p className="text-xs text-gray-500 mt-1">Average is 28 days. Range: 20-45 days.</p>
        </div>
      </div>

      {result && (
        <>
          {/* Progress Bar */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Pregnancy Progress
            </h3>
            <div className="relative">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                <div
                  className="bg-gradient-to-r from-pink-400 to-pink-600 h-4 rounded-full transition-all duration-500"
                  style={{ width: `${result.percentageComplete}%` }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
                <span>Week 0</span>
                <span className="font-medium text-pink-600 dark:text-pink-400">
                  {result.weeksPregnant} weeks ({result.percentageComplete}%)
                </span>
                <span>Week 40</span>
              </div>
            </div>
          </div>

          {/* Milestones */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Key Milestones
            </h3>
            <div className="space-y-3">
              {result.milestones.map((milestone: any) => {
                const isPast = result.today >= milestone.date;
                const isCurrent = result.weeksPregnant >= milestone.week - 1 && result.weeksPregnant < milestone.week;
                return (
                  <div
                    key={milestone.week}
                    className={`flex items-center p-3 rounded-lg ${
                      isCurrent
                        ? 'bg-pink-100 dark:bg-pink-900/30 border-l-4 border-pink-500'
                        : isPast
                        ? 'bg-green-50 dark:bg-green-900/20'
                        : 'bg-gray-50 dark:bg-gray-800'
                    }`}
                  >
                    <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-gray-700 shadow-sm">
                      <span className={`text-sm font-bold ${isPast ? 'text-green-600' : isCurrent ? 'text-pink-600' : 'text-gray-400'}`}>
                        W{milestone.week}
                      </span>
                    </div>
                    <div className="ml-4 flex-1">
                      <p className={`text-sm font-medium ${isPast ? 'text-gray-500' : isCurrent ? 'text-pink-600 dark:text-pink-400' : 'text-gray-900 dark:text-white'}`}>
                        {milestone.label}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatDate(milestone.date)}
                      </p>
                    </div>
                    {isPast && (
                      <span className="text-green-500 text-xl">✓</span>
                    )}
                    {isCurrent && (
                      <span className="text-pink-500 text-xl animate-pulse">●</span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Baby Size Comparison */}
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Baby Size This Week
            </h3>
            <div className="text-center py-4">
              <div className="text-4xl mb-2">
                {result.weeksPregnant < 12 ? '🫐' :
                 result.weeksPregnant < 16 ? '🍋' :
                 result.weeksPregnant < 20 ? '🥑' :
                 result.weeksPregnant < 24 ? '🥭' :
                 result.weeksPregnant < 28 ? '🥬' :
                 result.weeksPregnant < 32 ? '🥥' :
                 result.weeksPregnant < 36 ? '🍈' :
                 '🍉'}
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {result.weeksPregnant < 12 ? 'Size of a blueberry' :
                 result.weeksPregnant < 16 ? 'Size of a lemon' :
                 result.weeksPregnant < 20 ? 'Size of an avocado' :
                 result.weeksPregnant < 24 ? 'Size of a mango' :
                 result.weeksPregnant < 28 ? 'Size of a head of lettuce' :
                 result.weeksPregnant < 32 ? 'Size of a coconut' :
                 result.weeksPregnant < 36 ? 'Size of a cantaloupe' :
                 'Size of a watermelon'}
              </p>
            </div>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}