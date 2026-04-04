import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function TimeDurationCalculator() {
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('17:30');

  const result = useMemo(() => {
    if (!startTime || !endTime) return null;

    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);

    let startTotalMinutes = startHour * 60 + startMin;
    let endTotalMinutes = endHour * 60 + endMin;

    if (endTotalMinutes < startTotalMinutes) {
      endTotalMinutes += 24 * 60;
    }

    const diffMinutes = endTotalMinutes - startTotalMinutes;
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    const decimalHours = (diffMinutes / 60).toFixed(2);
    const payrollFriendly = `${hours}h ${minutes}m`;

    return {
      hours,
      minutes,
      totalMinutes: diffMinutes,
      decimalHours,
      payrollFriendly,
    };
  }, [startTime, endTime]);

  return (
    <CalculatorLayout
      title="Time Duration Calculator"
      description="Calculate the duration between two times"
      icon="⏱️"
      results={result ? [
        { label: 'Duration', value: `${result.hours}h ${result.minutes}m`, primary: true },
        { label: 'Total Minutes', value: `${result.totalMinutes} minutes` },
        { label: 'Decimal Hours', value: `${result.decimalHours} hours` },
        { label: 'Payroll Format', value: result.payrollFriendly },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="label">Start Time</label>
          <input
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="input-field text-2xl"
          />
        </div>
        <div>
          <label className="label">End Time</label>
          <input
            type="time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="input-field text-2xl"
          />
        </div>
      </div>

      {result && (
        <div className="mt-6 card">
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Duration Breakdown
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Hours</div>
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">{result.hours}</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Minutes</div>
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">{result.minutes}</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Minutes</div>
              <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{result.totalMinutes}</div>
            </div>
            <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Decimal Hours</div>
              <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{result.decimalHours}</div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 card">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
          Common Use Cases
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="font-medium text-gray-900 dark:text-white mb-1">Work Hours</div>
            <p>Calculate daily work hours for timesheets and payroll</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="font-medium text-gray-900 dark:text-white mb-1">Event Planning</div>
            <p>Determine duration of meetings, events, or activities</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="font-medium text-gray-900 dark:text-white mb-1">Travel Time</div>
            <p>Calculate travel duration between departure and arrival</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <div className="font-medium text-gray-900 dark:text-white mb-1">Sleep Tracking</div>
            <p>Track sleep duration from bedtime to wake time</p>
          </div>
        </div>
      </div>
    </CalculatorLayout>
  );
}