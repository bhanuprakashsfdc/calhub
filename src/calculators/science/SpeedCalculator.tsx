import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

type CalculationType = 'speed' | 'distance' | 'time';

export default function SpeedCalculator() {
  const [calcType, setCalcType] = useState<CalculationType>('speed');
  const [speed, setSpeed] = useState<number>(60);
  const [distance, setDistance] = useState<number>(120);
  const [time, setTime] = useState<number>(2);
  const [timeUnit, setTimeUnit] = useState<'hours' | 'minutes' | 'seconds'>('hours');

  const result = useMemo(() => {
    if (calcType === 'speed') {
      const timeInHours = timeUnit === 'minutes' ? time / 60 : timeUnit === 'seconds' ? time / 3600 : time;
      const s = distance / timeInHours;
      return { speed: s, distance, time, timeInHours };
    } else if (calcType === 'distance') {
      const timeInHours = timeUnit === 'minutes' ? time / 60 : timeUnit === 'seconds' ? time / 3600 : time;
      const d = speed * timeInHours;
      return { speed, distance: d, time, timeInHours };
    } else {
      const timeInHours = distance / speed;
      const timeInSeconds = timeInHours * 3600;
      const timeInMinutes = timeInHours * 60;
      return { speed, distance, time: timeInHours, timeInSeconds, timeInMinutes };
    }
  }, [calcType, speed, distance, time, timeUnit]);

  return (
    <CalculatorLayout
      title="Speed Calculator"
      description="Calculate speed, distance, and time"
      icon="🚀"
      results={[
        { label: 'Speed', value: `${calcType === 'speed' ? result.speed : calcType === 'distance' ? result.speed : result.speed.toFixed(2)} ${calcType === 'speed' ? 'mph' : 'mph'}`, primary: calcType === 'speed' },
        { label: 'Distance', value: `${result.distance.toFixed(2)} miles` },
        { label: 'Time', value: calcType === 'time' 
          ? `${result.timeInMinutes?.toFixed(1)} min / ${result.timeInSeconds?.toFixed(0)} sec` 
          : `${result.timeInHours?.toFixed(2)} hours` },
      ]}
    >
      <div className="mb-6">
        <label className="label">Calculate</label>
        <div className="flex flex-wrap gap-2">
          {(['speed', 'distance', 'time'] as CalculationType[]).map((type) => (
            <button
              key={type}
              onClick={() => setCalcType(type)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                calcType === type ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Speed (mph)</label>
          <input type="number" value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="input-field" disabled={calcType === 'speed'} />
        </div>
        <div>
          <label className="label">Distance (miles)</label>
          <input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="input-field" disabled={calcType === 'distance'} />
        </div>
        <div>
          <label className="label">Time</label>
          <div className="flex gap-2">
            <input type="number" value={time} onChange={(e) => setTime(Number(e.target.value))} className="input-field flex-1" disabled={calcType === 'time'} />
            <select value={timeUnit} onChange={(e) => setTimeUnit(e.target.value as 'hours' | 'minutes' | 'seconds')} className="input-field w-28" disabled={calcType === 'time'}>
              <option value="hours">Hours</option>
              <option value="minutes">Min</option>
              <option value="seconds">Sec</option>
            </select>
          </div>
        </div>
      </div>

      <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20">
        <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">Speed Formula</h3>
        <p className="text-lg font-mono text-blue-700">Speed = Distance / Time</p>
      </div>
    </CalculatorLayout>
  );
}