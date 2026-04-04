import { useState, useEffect, useCallback } from 'react';

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  nextBirthday: number; // days until next birthday
  birthDayOfWeek: string;
}

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState<string>('2000-01-01');
  const [targetDate, setTargetDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [result, setResult] = useState<AgeResult | null>(null);

  const calculateAge = useCallback(() => {
    const birth = new Date(birthDate);
    const target = new Date(targetDate);

    if (isNaN(birth.getTime()) || isNaN(target.getTime()) || birth > target) {
      setResult(null);
      return;
    }

    // Calculate years, months, days
    let years = target.getFullYear() - birth.getFullYear();
    let months = target.getMonth() - birth.getMonth();
    let days = target.getDate() - birth.getDate();

    if (days < 0) {
      months--;
      const prevMonth = new Date(target.getFullYear(), target.getMonth(), 0);
      days += prevMonth.getDate();
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    // Total calculations
    const totalDays = Math.floor((target.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;

    // Next birthday
    const currentYear = target.getFullYear();
    let nextBirthday = new Date(currentYear, birth.getMonth(), birth.getDate());
    if (nextBirthday < target) {
      nextBirthday = new Date(currentYear + 1, birth.getMonth(), birth.getDate());
    }
    const daysUntilNextBirthday = Math.floor(
      (nextBirthday.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
    );

    // Day of week born
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const birthDayOfWeek = daysOfWeek[birth.getDay()];

    setResult({
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      nextBirthday: daysUntilNextBirthday,
      birthDayOfWeek,
    });
  }, [birthDate, targetDate]);

  useEffect(() => {
    calculateAge();
  }, [calculateAge]);

  return (
    <div className="space-y-6">
      {/* Birth Date */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Date of Birth
        </label>
        <input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="input-field"
        />
      </div>

      {/* Target Date */}
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          Calculate Age On
        </label>
        <input
          type="date"
          value={targetDate}
          onChange={(e) => setTargetDate(e.target.value)}
          className="input-field"
        />
        <button
          onClick={() => setTargetDate(new Date().toISOString().split('T')[0])}
          className="mt-2 text-sm text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          Use today's date
        </button>
      </div>

      {/* Results */}
      {result && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-center mb-6">
            <div className="text-sm text-slate-400 mb-1">Your Age</div>
            <div className="flex items-baseline justify-center gap-2">
              <span className="text-5xl font-bold text-white">{result.years}</span>
              <span className="text-lg text-slate-400">years</span>
            </div>
            <div className="flex items-baseline justify-center gap-2 mt-1">
              <span className="text-3xl font-bold text-white">{result.months}</span>
              <span className="text-base text-slate-400">months</span>
              <span className="text-3xl font-bold text-white ml-2">{result.days}</span>
              <span className="text-base text-slate-400">days</span>
            </div>
          </div>

          {/* Detailed Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Total Days</div>
              <div className="text-xl font-semibold text-white">
                {result.totalDays.toLocaleString()}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Total Weeks</div>
              <div className="text-xl font-semibold text-white">
                {result.totalWeeks.toLocaleString()}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Total Months</div>
              <div className="text-xl font-semibold text-white">
                {result.totalMonths.toLocaleString()}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Next Birthday</div>
              <div className="text-xl font-semibold text-accent-400">
                {result.nextBirthday} days
              </div>
            </div>
          </div>

          {/* Birth Day */}
          <div className="mt-4 bg-slate-800/50 rounded-lg p-4 text-center">
            <div className="text-sm text-slate-400">You were born on a</div>
            <div className="text-xl font-semibold text-primary-400">{result.birthDayOfWeek}</div>
          </div>
        </div>
      )}
    </div>
  );
}