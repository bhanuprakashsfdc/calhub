import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  days: number;
  weeks: number;
  months: number;
  years: string;
  totalHours: number;
  totalMinutes: number;
}

export default function DayCounterCalculator() {
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-12-31');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    if (isValidDate(start) && isValidDate(end)) {
      const diffTime = Math.abs(end.getTime() - start.getTime());
      const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      setResult({
        days,
        weeks: Math.floor(days / 7),
        months: Math.floor(days / 30.44),
        years: (days / 365.25).toFixed(1),
        totalHours: days * 24,
        totalMinutes: days * 24 * 60
      });
    }
  }, [startDate, endDate]);

  return (
    <CalculatorLayout
      title="Day Counter Calculator"
      description="Calculate the number of days between two dates."
      icon="📅"
      results={result ? [
        { label: 'Days', value: result.days, primary: true },
        { label: 'Weeks', value: `${result.weeks} weeks` },
        { label: 'Months', value: `${result.months} months` },
        { label: 'Years', value: `${result.years} years` },
        { label: 'Total Hours', value: result.totalHours.toLocaleString() },
        { label: 'Total Minutes', value: result.totalMinutes.toLocaleString() },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Start Date</label>
          <input
            type="date"
            className="input-field"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div>
          <label className="label">End Date</label>
          <input
            type="date"
            className="input-field"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>
    </CalculatorLayout>
  );
}

function isValidDate(date: Date): boolean {
  return date instanceof Date && !isNaN(date.getTime());
}