import { useState, useEffect, useCallback } from 'react';

interface EMIResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
}

export default function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState<number>(1000000);
  const [interestRate, setInterestRate] = useState<number>(8.5);
  const [loanTenure, setLoanTenure] = useState<number>(20);
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [result, setResult] = useState<EMIResult | null>(null);

  const calculateEMI = useCallback(() => {
    const principal = loanAmount;
    const annualRate = interestRate;
    const tenureInMonths = tenureType === 'years' ? loanTenure * 12 : loanTenure;

    if (principal <= 0 || annualRate <= 0 || tenureInMonths <= 0) {
      setResult(null);
      return;
    }

    const monthlyRate = annualRate / (12 * 100);
    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureInMonths)) /
      (Math.pow(1 + monthlyRate, tenureInMonths) - 1);

    const totalPayment = emi * tenureInMonths;
    const totalInterest = totalPayment - principal;

    setResult({
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    });
  }, [loanAmount, interestRate, loanTenure, tenureType]);

  useEffect(() => {
    calculateEMI();
  }, [calculateEMI]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="space-y-6">
      {/* Loan Amount */}
      <div>
        <label className="label">
          Loan Amount (₹)
        </label>
        <input
          type="number"
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="input-field"
          placeholder="Enter loan amount"
          min="1"
        />
        <input
          type="range"
          min="100000"
          max="10000000"
          step="50000"
          value={loanAmount}
          onChange={(e) => setLoanAmount(Number(e.target.value))}
          className="w-full mt-3 accent-indigo-600"
        />
      </div>

      {/* Interest Rate */}
      <div>
        <label className="label">
          Interest Rate (% per year)
        </label>
        <input
          type="number"
          value={interestRate}
          onChange={(e) => setInterestRate(Number(e.target.value))}
          className="input-field"
          placeholder="Enter interest rate"
          min="0.1"
          max="30"
          step="0.1"
        />
        <input
          type="range"
          min="1"
          max="20"
          step="0.1"
          value={interestRate}
          onChange={(e) => setInterestRate(Number(e.target.value))}
          className="w-full mt-3 accent-indigo-600"
        />
      </div>

      {/* Loan Tenure */}
      <div>
        <label className="label">
          Loan Tenure
        </label>
        <div className="flex space-x-2 mb-3">
          <input
            type="number"
            value={loanTenure}
            onChange={(e) => setLoanTenure(Number(e.target.value))}
            className="input-field flex-1"
            placeholder="Enter tenure"
            min="1"
          />
          <select
            value={tenureType}
            onChange={(e) => setTenureType(e.target.value as 'years' | 'months')}
            className="input-field w-32"
          >
            <option value="years">Years</option>
            <option value="months">Months</option>
          </select>
        </div>
        {tenureType === 'years' && (
          <input
            type="range"
            min="1"
            max="30"
            step="1"
            value={loanTenure}
            onChange={(e) => setLoanTenure(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        )}
      </div>

      {/* Results */}
      {result && (
        <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="text-center mb-6">
            <div className="text-sm text-slate-400 mb-1">Monthly EMI</div>
            <div className="text-4xl font-bold text-white">
              {formatCurrency(result.emi)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Total Interest</div>
              <div className="text-lg font-semibold text-accent-400">
                {formatCurrency(result.totalInterest)}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-lg p-4">
              <div className="text-sm text-slate-400">Total Payment</div>
              <div className="text-lg font-semibold text-primary-400">
                {formatCurrency(result.totalPayment)}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}