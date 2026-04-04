import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  dayOfWeek: string;
  dayNumber: number;
  weekNumber: number;
  dayOfYear: number;
  isWeekend: boolean;
  daysUntil: number;
}

export default function DayOfWeekCalculator() {
  const [date, setDate] = useState('2024-12-25');
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const d = new Date(date);
    if (d instanceof Date && !isNaN(d.getTime())) {
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const dayNumber = d.getDay();
      const dayOfWeek = days[dayNumber];
      
      // Week number (ISO 8601)
      const firstDayOfYear = new Date(d.getFullYear(), 0, 1);
      const pastDaysOfYear = (d.getTime() - firstDayOfYear.getTime()) / 86400000;
      const weekNumber = Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
      
      // Day of year
      const dayOfYear = Math.ceil((d.getTime() - new Date(d.getFullYear(), 0, 0).getTime()) / 86400000);
      
      // Is weekend
      const isWeekend = dayNumber === 0 || dayNumber === 6;
      
      // Days until this date from today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const targetDate = new Date(d);
      targetDate.setHours(0, 0, 0, 0);
      const daysUntil = Math.ceil((targetDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      
      setResult({ dayOfWeek, dayNumber, weekNumber, dayOfYear, isWeekend, daysUntil });
    }
  }, [date]);

  return (
    <CalculatorLayout
      title="Day of Week Calculator"
      description="Find out what day of the week any date falls on, plus additional date information."
      icon="📆"
      results={result ? [
        { label: 'Day of Week', value: result.dayOfWeek, primary: true },
        { label: 'Week Number', value: `Week ${result.weekNumber}` },
        { label: 'Day of Year', value: `Day ${result.dayOfYear}` },
        { label: 'Is Weekend', value: result.isWeekend ? 'Yes' : 'No' },
        { label: 'Days Until', value: result.daysUntil >= 0 ? `${result.daysUntil} days` : `${Math.abs(result.daysUntil)} days ago` },
      ] : []}
    >
      <div>
        <label className="label">Select a Date</label>
        <input
          type="date"
          className="input-field"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
    </CalculatorLayout>
  );
}