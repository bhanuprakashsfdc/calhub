import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface TimeEntry {
  id: number;
  date: string;
  clockIn: string;
  clockOut: string;
  breakMinutes: number;
}

export default function HoursCalculator() {
  const [entries, setEntries] = useState<TimeEntry[]>([
    { id: 1, date: '', clockIn: '09:00', clockOut: '17:00', breakMinutes: 30 },
  ]);
  const [hourlyRate, setHourlyRate] = useState<number>(0);

  const calculateDayHours = (entry: TimeEntry) => {
    if (!entry.clockIn || !entry.clockOut) return 0;
    
    const [inHour, inMin] = entry.clockIn.split(':').map(Number);
    const [outHour, outMin] = entry.clockOut.split(':').map(Number);
    
    let inTotal = inHour * 60 + inMin;
    let outTotal = outHour * 60 + outMin;
    
    if (outTotal < inTotal) outTotal += 24 * 60; // overnight
    
    const worked = outTotal - inTotal - entry.breakMinutes;
    return Math.max(0, worked);
  };

  const result = useMemo(() => {
    const calculated = entries.map(entry => ({
      ...entry,
      minutesWorked: calculateDayHours(entry),
      hoursWorked: calculateDayHours(entry) / 60,
    }));

    const totalMinutes = calculated.reduce((sum, e) => sum + e.minutesWorked, 0);
    const totalHours = totalMinutes / 60;
    const grossPay = totalHours * hourlyRate;

    return {
      entries: calculated,
      totalHours,
      totalMinutes,
      grossPay,
      dailyBreakdown: calculated.filter(e => e.minutesWorked > 0),
    };
  }, [entries, hourlyRate]);

  const addEntry = () => {
    setEntries([...entries, {
      id: Date.now(),
      date: '',
      clockIn: '09:00',
      clockOut: '17:00',
      breakMinutes: 30,
    }]);
  };

  const removeEntry = (id: number) => {
    if (entries.length > 1) {
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  const updateEntry = (id: number, field: keyof TimeEntry, value: any) => {
    setEntries(entries.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  return (
    <CalculatorLayout
      title="Hours Calculator"
      description="Calculate total hours worked and wages from time cards"
      icon="⏰"
      results={result.totalHours > 0 ? [
        { label: 'Total Hours', value: `${result.totalHours.toFixed(2)} hours`, primary: true },
        { label: 'Total Minutes', value: `${result.totalMinutes} minutes` },
        ...(hourlyRate > 0 ? [{ label: 'Gross Pay', value: `$${result.grossPay.toFixed(2)}` }] : []),
      ] : []}
    >
      <div className="mb-6">
        <label className="label">Hourly Rate ($)</label>
        <input
          type="number"
          value={hourlyRate}
          onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value)))}
          className="input-field w-32"
          placeholder="0.00"
          min="0"
          step="0.01"
        />
      </div>

      <div className="space-y-4">
        {result.entries.map((entry, index) => (
          <div key={entry.id} className="card p-4">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold text-gray-900 dark:text-white">Entry {index + 1}</h4>
              {entries.length > 1 && (
                <button
                  onClick={() => removeEntry(entry.id)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  Remove
                </button>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div>
                <label className="label text-xs">Date</label>
                <input
                  type="date"
                  value={entry.date}
                  onChange={(e) => updateEntry(entry.id, 'date', e.target.value)}
                  className="input-field text-sm"
                />
              </div>
              <div>
                <label className="label text-xs">Clock In</label>
                <input
                  type="time"
                  value={entry.clockIn}
                  onChange={(e) => updateEntry(entry.id, 'clockIn', e.target.value)}
                  className="input-field text-sm"
                />
              </div>
              <div>
                <label className="label text-xs">Clock Out</label>
                <input
                  type="time"
                  value={entry.clockOut}
                  onChange={(e) => updateEntry(entry.id, 'clockOut', e.target.value)}
                  className="input-field text-sm"
                />
              </div>
              <div>
                <label className="label text-xs">Break (min)</label>
                <input
                  type="number"
                  value={entry.breakMinutes}
                  onChange={(e) => updateEntry(entry.id, 'breakMinutes', Math.max(0, Number(e.target.value)))}
                  className="input-field text-sm"
                  min="0"
                />
              </div>
              <div>
                <label className="label text-xs">Hours Worked</label>
                <div className="input-field text-sm bg-gray-100 dark:bg-gray-700">
                  {(entry.minutesWorked / 60).toFixed(2)}h
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={addEntry}
        className="mt-4 px-6 py-2 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
      >
        + Add Time Entry
      </button>

      {result.dailyBreakdown.length > 0 && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Daily Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Date</th>
                  <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">In</th>
                  <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Out</th>
                  <th className="text-left py-2 px-3 text-gray-600 dark:text-gray-400">Break</th>
                  <th className="text-right py-2 px-3 text-gray-600 dark:text-gray-400">Hours</th>
                </tr>
              </thead>
              <tbody>
                {result.dailyBreakdown.map((entry) => (
                  <tr key={entry.id} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3">{entry.date || '-'}</td>
                    <td className="py-2 px-3">{entry.clockIn}</td>
                    <td className="py-2 px-3">{entry.clockOut}</td>
                    <td className="py-2 px-3">{entry.breakMinutes}min</td>
                    <td className="py-2 px-3 text-right font-medium">{(entry.minutesWorked / 60).toFixed(2)}h</td>
                  </tr>
                ))}
                <tr className="font-semibold bg-gray-50 dark:bg-gray-800">
                  <td colSpan={4} className="py-3 px-3 text-right">Total:</td>
                  <td className="py-3 px-3 text-right text-blue-600 dark:text-blue-400">
                    {result.totalHours.toFixed(2)}h
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}