import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

type DateResult = 
  | { type: 'diff'; days: number; weeks: number; months: number; years: number; hours: number; minutes: number }
  | { type: 'calculated'; resultDate: string; resultISO: string; dayOfWeek: string }
  | null;

export default function DateCalculator() {
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');
  const [operation, setOperation] = useState<'diff' | 'add' | 'subtract'>('diff');
  const [addDays, setAddDays] = useState<number>(0);
  const [addMonths, setAddMonths] = useState<number>(0);
  const [addYears, setAddYears] = useState<number>(0);

  const result: DateResult = useMemo(() => {
    if (!startDate) return null;

    const start = new Date(startDate);

    if (operation === 'diff' && endDate) {
      const end = new Date(endDate);
      const diffMs = end.getTime() - start.getTime();
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      const diffWeeks = Math.floor(diffDays / 7);
      const diffMonths = Math.floor(diffDays / 30.44);
      const diffYears = Math.floor(diffDays / 365.25);

      return {
        type: 'diff',
        days: Math.abs(diffDays),
        weeks: diffWeeks,
        months: diffMonths,
        years: diffYears,
        hours: Math.floor(Math.abs(diffMs) / (1000 * 60 * 60)),
        minutes: Math.floor(Math.abs(diffMs) / (1000 * 60)),
      };
    }

    if ((operation === 'add' || operation === 'subtract') && (addDays > 0 || addMonths > 0 || addYears > 0)) {
      const multiplier = operation === 'add' ? 1 : -1;
      const calcResult = new Date(start);
      calcResult.setDate(calcResult.getDate() + (addDays * multiplier));
      calcResult.setMonth(calcResult.getMonth() + (addMonths * multiplier));
      calcResult.setFullYear(calcResult.getFullYear() + (addYears * multiplier));

      return {
        type: 'calculated',
        resultDate: calcResult.toDateString(),
        resultISO: calcResult.toISOString().split('T')[0],
        dayOfWeek: calcResult.toLocaleDateString('en-US', { weekday: 'long' }),
      };
    }

    return null;
  }, [startDate, endDate, operation, addDays, addMonths, addYears]);

  const resultsArray = result ? (
    result.type === 'diff' ? [
      { label: 'Days', value: `${result.days} days`, primary: true },
      { label: 'Weeks', value: `${result.weeks} weeks` },
      { label: 'Months', value: `${result.months} months` },
      { label: 'Years', value: `${result.years} years` },
      { label: 'Hours', value: `${result.hours.toLocaleString()} hours` },
    ] : [
      { label: 'Result Date', value: result.resultDate, primary: true },
      { label: 'ISO Format', value: result.resultISO },
      { label: 'Day of Week', value: result.dayOfWeek },
    ]
  ) : [];

  return (
    <CalculatorLayout
      title="Date Calculator"
      description="Calculate the difference between dates or add/subtract time from a date"
      icon="📆"
      results={resultsArray}
    >
      <div className="mb-6">
        <label className="label">Operation</label>
        <div className="flex flex-wrap gap-2">
          {(['diff', 'add', 'subtract'] as const).map((op) => (
            <button
              key={op}
              onClick={() => setOperation(op)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                operation === op ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
              }`}
            >
              {op === 'diff' ? 'Difference Between Dates' : op === 'add' ? 'Add Time' : 'Subtract Time'}
            </button>
          ))}
        </div>
      </div>

      {operation === 'diff' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="label">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="label">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="input-field"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="label">Years</label>
              <input
                type="number"
                value={addYears}
                onChange={(e) => setAddYears(Number(e.target.value))}
                className="input-field"
                placeholder="0"
              />
            </div>
            <div>
              <label className="label">Months</label>
              <input
                type="number"
                value={addMonths}
                onChange={(e) => setAddMonths(Number(e.target.value))}
                className="input-field"
                placeholder="0"
              />
            </div>
            <div>
              <label className="label">Days</label>
              <input
                type="number"
                value={addDays}
                onChange={(e) => setAddDays(Number(e.target.value))}
                className="input-field"
                placeholder="0"
              />
            </div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}