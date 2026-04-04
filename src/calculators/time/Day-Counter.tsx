import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function DayCounterCalculator() {
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-12-31');
  const [includeEnd, setIncludeEnd] = useState('no');
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    calculate();
  }, [startDate, endDate, includeEnd]);

  const calculate = () => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const days = includeEnd === 'yes' ? diffDays + 1 : diffDays;

    const weeks = Math.floor(days / 7);
    const remainingDays = days % 7;
    const months = Math.floor(days / 30.44);
    const years = (days / 365.25).toFixed(1);

    setResult({
      days,
      weeks: `${weeks} weeks, ${remainingDays} days`,
      months: `${months} months`,
      years: `${years} years`,
      hours: (days * 24).toLocaleString(),
      minutes: (days * 1440).toLocaleString(),
    });
  };

  return (
    <CalculatorLayout
      title="Day Counter"
      description="Count the number of days between two dates"
      icon="📅"
      results={result ? [
        { label: 'Total Days', value: result.days.toString(), primary: true },
        { label: 'Weeks & Days', value: result.weeks },
        { label: 'Months (approx)', value: result.months },
        { label: 'Years (approx)', value: result.years },
        { label: 'Hours', value: result.hours },
        { label: 'Minutes', value: result.minutes },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Start Date</label>
          <input type="date" className="input-field" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label className="label">End Date</label>
          <input type="date" className="input-field" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
        <div>
          <label className="label">Include End Date</label>
          <select className="input-field" value={includeEnd} onChange={(e) => setIncludeEnd(e.target.value)}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
      </div>
    </CalculatorLayout>
  );
}