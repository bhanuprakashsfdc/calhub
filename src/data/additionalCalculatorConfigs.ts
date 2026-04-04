/**
 * Additional Calculator Configurations
 * This file contains configurations for calculators not in the main calculatorConfig.ts
 */

import { CalculatorConfig } from './calculatorConfig';

// Helper formatters
const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
const formatPercent = (value: number) => `${value.toFixed(2)}%`;

// Time & Date Calculator Configs
const timeDurationCalcConfig: Record<string, CalculatorConfig> = {
  'time-duration-calculator': {
    id: 'time-duration-calculator',
    title: 'Time Duration Calculator',
    description: 'Calculate duration between times',
    icon: '⏱️',
    category: 'time',
    keywords: ['duration', 'time', 'hours', 'minutes'],
    inputs: [
      { id: 'startHour', label: 'Start Hour', type: 'number', defaultValue: 9 },
      { id: 'startMin', label: 'Start Minute', type: 'number', defaultValue: 0 },
      { id: 'endHour', label: 'End Hour', type: 'number', defaultValue: 17 },
      { id: 'endMin', label: 'End Minute', type: 'number', defaultValue: 30 },
    ],
    calculate: (values) => {
      const startMins = (Number(values.startHour) || 0) * 60 + (Number(values.startMin) || 0);
      const endMins = (Number(values.endHour) || 0) * 60 + (Number(values.endMin) || 0);
      const diff = Math.max(0, endMins - startMins);
      return [
        { id: 'hours', label: 'Hours', value: Math.floor(diff / 60).toString(), primary: false },
        { id: 'minutes', label: 'Minutes', value: (diff % 60).toString(), primary: true },
      ];
    },
  },
};

const hoursCalcConfig: Record<string, CalculatorConfig> = {
  'hours-calculator': {
    id: 'hours-calculator',
    title: 'Hours Calculator',
    description: 'Calculate total hours from time entries',
    icon: '🕐',
    category: 'time',
    keywords: ['hours', 'work', 'time'],
    inputs: [
      { id: 'hours', label: 'Hours', type: 'number', defaultValue: 8 },
      { id: 'minutes', label: 'Minutes', type: 'number', defaultValue: 30 },
    ],
    calculate: (values) => {
      const h = Number(values.hours) || 0;
      const m = Number(values.minutes) || 0;
      return [{ id: 'total', label: 'Total Hours', value: (h + m / 60).toFixed(2), primary: true }];
    },
  },
};

const timeCardCalcConfig: Record<string, CalculatorConfig> = {
  'time-card-calculator': {
    id: 'time-card-calculator',
    title: 'Time Card Calculator',
    description: 'Calculate work hours for time card',
    icon: '📋',
    category: 'time',
    keywords: ['timecard', 'work', 'hours', 'payroll'],
    inputs: [
      { id: 'days', label: 'Days Worked', type: 'number', defaultValue: 5 },
      { id: 'hoursPerDay', label: 'Hours Per Day', type: 'number', defaultValue: 8 },
    ],
    calculate: (values) => {
      const days = Number(values.days) || 0;
      const hoursPerDay = Number(values.hoursPerDay) || 0;
      return [
        { id: 'total', label: 'Total Hours', value: (days * hoursPerDay).toString(), primary: true },
        { id: 'pay', label: 'Est. Pay (at $15/hr)', value: (days * hoursPerDay * 15).toString(), primary: false },
      ];
    },
  },
};

const timeZoneCalcConfig: Record<string, CalculatorConfig> = {
  'time-zone-calculator': {
    id: 'time-zone-calculator',
    title: 'Time Zone Calculator',
    description: 'Convert time between time zones',
    icon: '🌍',
    category: 'time',
    keywords: ['timezone', 'convert', 'gmt', 'utc'],
    inputs: [
      { id: 'time', label: 'Time', type: 'number', defaultValue: 1200 },
      { id: 'fromZone', label: 'From Zone', type: 'select', defaultValue: 'est', options: [
        { value: 'pst', label: 'PST (UTC-8)' },
        { value: 'mst', label: 'MST (UTC-7)' },
        { value: 'cst', label: 'CST (UTC-6)' },
        { value: 'est', label: 'EST (UTC-5)' },
        { value: 'utc', label: 'UTC' },
      ]},
      { id: 'toZone', label: 'To Zone', type: 'select', defaultValue: 'utc', options: [
        { value: 'pst', label: 'PST (UTC-8)' },
        { value: 'mst', label: 'MST (UTC-7)' },
        { value: 'cst', label: 'CST (UTC-6)' },
        { value: 'est', label: 'EST (UTC-5)' },
        { value: 'utc', label: 'UTC' },
      ]},
    ],
    calculate: (values) => {
      const offsets: Record<string, number> = { pst: -8, mst: -7, cst: -6, est: -5, utc: 0 };
      const fromOffset = offsets[values.fromZone as string] || 0;
      const toOffset = offsets[values.toZone as string] || 0;
      const time = Number(values.time) || 0;
      const hours = Math.floor(time / 100);
      const mins = time % 100;
      const totalMins = hours * 60 + mins + (toOffset - fromOffset) * 60;
      const newHours = Math.floor(((totalMins % 1440) + 1440) % 1440 / 60);
      const newMins = ((totalMins % 60) + 60) % 60;
      return [{ id: 'result', label: 'Result', value: `${newHours.toString().padStart(2, '0')}:${newMins.toString().padStart(2, '0')}`, primary: true }];
    },
  },
};

const dayCounterConfig: Record<string, CalculatorConfig> = {
  'day-counter': {
    id: 'day-counter',
    title: 'Day Counter',
    description: 'Count days between dates',
    icon: '📅',
    category: 'time',
    keywords: ['days', 'date', 'count'],
    inputs: [
      { id: 'startDate', label: 'Start Date', type: 'date', defaultValue: '2024-01-01' },
      { id: 'endDate', label: 'End Date', type: 'date', defaultValue: '2024-12-31' },
    ],
    calculate: (values) => {
      const start = new Date(values.startDate as string);
      const end = new Date(values.endDate as string);
      const days = Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
      return [{ id: 'days', label: 'Days', value: Math.max(0, days).toString(), primary: true }];
    },
  },
};

const dayOfWeekCalcConfig: Record<string, CalculatorConfig> = {
  'day-of-week-calculator': {
    id: 'day-of-week-calculator',
    title: 'Day of Week Calculator',
    description: 'Find day of week for a date',
    icon: '🗓️',
    category: 'time',
    keywords: ['day', 'week', 'date'],
    inputs: [
      { id: 'date', label: 'Date', type: 'date', defaultValue: '2024-01-01' },
    ],
    calculate: (values) => {
      const d = new Date(values.date as string);
      const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      return [{ id: 'day', label: 'Day', value: days[d.getDay()], primary: true }];
    },
  },
};

const dateCalculatorConfig: Record<string, CalculatorConfig> = {
  'date-calculator': {
    id: 'date-calculator',
    title: 'Date Calculator',
    description: 'Add or subtract days from a date',
    icon: '📆',
    category: 'time',
    keywords: ['date', 'add', 'subtract', 'days'],
    inputs: [
      { id: 'date', label: 'Date', type: 'date', defaultValue: '2024-01-01' },
      { id: 'days', label: 'Days to Add', type: 'number', defaultValue: 30 },
    ],
    calculate: (values) => {
      const d = new Date(values.date as string);
      d.setDate(d.getDate() + (Number(values.days) || 0));
      return [{ id: 'result', label: 'Result', value: d.toISOString().split('T')[0], primary: true }];
    },
  },
};

// Finance Calculator Configurations
export const additionalFinanceConfigs: Record<string, CalculatorConfig> = {
  'simple-interest-calculator': {
    id: 'simple-interest-calculator',
    title: 'Simple Interest Calculator',
    description: 'Calculate simple interest on loans and deposits',
    icon: '🏦',
    category: 'finance',
    keywords: ['simple interest', 'principal', 'rate', 'time'],
    inputs: [
      { id: 'principal', label: 'Principal Amount', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 5, min: 0, max: 100, step: 0.1, unit: '%' },
      { id: 'time', label: 'Time Period', type: 'number', defaultValue: 3, min: 0, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const time = Number(values.time) || 0;
      const interest = principal * (rate / 100) * time;
      const total = principal + interest;
      return [
        { id: 'interest', label: 'Simple Interest', value: formatCurrency(interest), primary: false },
        { id: 'total', label: 'Total Amount', value: formatCurrency(total), primary: true },
      ];
    },
  },

  'compound-interest-calculator': {
    id: 'compound-interest-calculator',
    title: 'Compound Interest Calculator',
    description: 'Calculate compound interest with various compounding frequencies',
    icon: '📈',
    category: 'finance',
    keywords: ['compound interest', 'investment', 'savings', 'growth'],
    inputs: [
      { id: 'principal', label: 'Initial Investment', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 7, min: 0, max: 100, step: 0.1, unit: '%' },
      { id: 'years', label: 'Investment Period', type: 'number', defaultValue: 10, min: 1, step: 1, unit: 'years' },
      { id: 'compounding', label: 'Compounding Frequency', type: 'select', defaultValue: 12, options: [
        { value: 1, label: 'Annually' },
        { value: 4, label: 'Quarterly' },
        { value: 12, label: 'Monthly' },
        { value: 365, label: 'Daily' },
      ]},
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.years) || 0;
      const n = Number(values.compounding) || 12;
      const amount = principal * Math.pow(1 + (rate / 100 / n), n * years);
      const interest = amount - principal;
      return [
        { id: 'finalAmount', label: 'Final Amount', value: formatCurrency(amount), primary: true },
        { id: 'interest', label: 'Interest Earned', value: formatCurrency(interest), primary: false },
      ];
    },
  },

  'inflation-calculator': {
    id: 'inflation-calculator',
    title: 'Inflation Calculator',
    description: 'Calculate the impact of inflation on purchasing power',
    icon: '🎈',
    category: 'finance',
    keywords: ['inflation', 'purchasing power', 'CPI', 'cost of living'],
    inputs: [
      { id: 'amount', label: 'Current Amount', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' },
      { id: 'inflationRate', label: 'Annual Inflation Rate', type: 'number', defaultValue: 3, min: 0, max: 50, step: 0.1, unit: '%' },
      { id: 'years', label: 'Time Period', type: 'number', defaultValue: 10, min: 1, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const amount = Number(values.amount) || 0;
      const inflationRate = Number(values.inflationRate) || 0;
      const years = Number(values.years) || 0;
      const futureValue = amount * Math.pow(1 + inflationRate / 100, years);
      const purchasingPower = amount / Math.pow(1 + inflationRate / 100, years);
      return [
        { id: 'futureValue', label: 'Future Value Needed', value: formatCurrency(futureValue), primary: true },
        { id: 'purchasingPower', label: 'Future Purchasing Power', value: formatCurrency(purchasingPower), primary: false },
      ];
    },
  },

  'salary-calculator': {
    id: 'salary-calculator',
    title: 'Salary Calculator',
    description: 'Convert between hourly wage and annual salary',
    icon: '💼',
    category: 'finance',
    keywords: ['salary', 'hourly', 'wage', 'annual', 'monthly', 'weekly'],
    inputs: [
      { id: 'hourlyWage', label: 'Hourly Wage', type: 'number', defaultValue: 25, min: 0, step: 1, unit: '$' },
      { id: 'hoursPerWeek', label: 'Hours per Week', type: 'number', defaultValue: 40, min: 1, max: 168, step: 1 },
      { id: 'weeksPerYear', label: 'Weeks per Year', type: 'number', defaultValue: 52, min: 1, max: 52, step: 1 },
    ],
    calculate: (values) => {
      const hourlyWage = Number(values.hourlyWage) || 0;
      const hoursPerWeek = Number(values.hoursPerWeek) || 40;
      const weeksPerYear = Number(values.weeksPerYear) || 52;
      const annualSalary = hourlyWage * hoursPerWeek * weeksPerYear;
      const monthlySalary = annualSalary / 12;
      const weeklySalary = annualSalary / weeksPerYear;
      const dailySalary = weeklySalary / 5;
      return [
        { id: 'annualSalary', label: 'Annual Salary', value: formatCurrency(annualSalary), primary: true },
        { id: 'monthlySalary', label: 'Monthly Salary', value: formatCurrency(monthlySalary), primary: false },
        { id: 'weeklySalary', label: 'Weekly Salary', value: formatCurrency(weeklySalary), primary: false },
        { id: 'dailySalary', label: 'Daily Salary (5-day week)', value: formatCurrency(dailySalary), primary: false },
      ];
    },
  },

  'savings-calculator': {
    id: 'savings-calculator',
    title: 'Savings Calculator',
    description: 'Calculate savings growth with regular deposits',
    icon: '🐷',
    category: 'finance',
    keywords: ['savings', 'deposit', 'future value', 'regular deposits'],
    inputs: [
      { id: 'initialDeposit', label: 'Initial Deposit', type: 'number', defaultValue: 5000, min: 0, step: 100, unit: '$' },
      { id: 'monthlyDeposit', label: 'Monthly Deposit', type: 'number', defaultValue: 200, min: 0, step: 50, unit: '$' },
      { id: 'interestRate', label: 'Annual Interest Rate', type: 'number', defaultValue: 4, min: 0, max: 20, step: 0.1, unit: '%' },
      { id: 'years', label: 'Savings Period', type: 'number', defaultValue: 10, min: 1, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const initial = Number(values.initialDeposit) || 0;
      const monthlyDeposit = Number(values.monthlyDeposit) || 0;
      const rate = Number(values.interestRate) || 0;
      const years = Number(values.years) || 0;
      const monthlyRate = rate / 100 / 12;
      const months = years * 12;
      
      // Future value of initial deposit
      const fvInitial = initial * Math.pow(1 + monthlyRate, months);
      // Future value of monthly deposits (annuity)
      const fvDeposits = monthlyDeposit * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      const total = fvInitial + fvDeposits;
      const totalDeposits = initial + (monthlyDeposit * months);
      const interestEarned = total - totalDeposits;
      
      return [
        { id: 'total', label: 'Total Savings', value: formatCurrency(total), primary: true },
        { id: 'totalDeposits', label: 'Total Deposits', value: formatCurrency(totalDeposits), primary: false },
        { id: 'interestEarned', label: 'Interest Earned', value: formatCurrency(interestEarned), primary: false },
      ];
    },
  },

  'cd-calculator': {
    id: 'cd-calculator',
    title: 'CD Calculator',
    description: 'Calculate returns on certificates of deposit',
    icon: '🏦',
    category: 'finance',
    keywords: ['CD', 'certificate of deposit', 'bank', 'savings'],
    inputs: [
      { id: 'deposit', label: 'Deposit Amount', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' },
      { id: 'term', label: 'CD Term', type: 'number', defaultValue: 12, min: 1, step: 1, unit: 'months' },
      { id: 'apy', label: 'APY', type: 'number', defaultValue: 4.5, min: 0, max: 20, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const deposit = Number(values.deposit) || 0;
      const term = Number(values.term) || 12;
      const apy = Number(values.apy) || 0;
      const years = term / 12;
      const finalAmount = deposit * Math.pow(1 + apy / 100, years);
      const interest = finalAmount - deposit;
      return [
        { id: 'finalAmount', label: 'Maturity Value', value: formatCurrency(finalAmount), primary: true },
        { id: 'interest', label: 'Interest Earned', value: formatCurrency(interest), primary: false },
      ];
    },
  },

  'bond-calculator': {
    id: 'bond-calculator',
    title: 'Bond Calculator',
    description: 'Calculate bond yields and prices',
    icon: '📜',
    category: 'finance',
    keywords: ['bond', 'yield', 'coupon', 'fixed income'],
    inputs: [
      { id: 'faceValue', label: 'Face Value', type: 'number', defaultValue: 1000, min: 0, step: 100, unit: '$' },
      { id: 'couponRate', label: 'Coupon Rate', type: 'number', defaultValue: 5, min: 0, max: 20, step: 0.1, unit: '%' },
      { id: 'yearsToMaturity', label: 'Years to Maturity', type: 'number', defaultValue: 10, min: 1, step: 1, unit: 'years' },
      { id: 'marketPrice', label: 'Current Market Price', type: 'number', defaultValue: 1000, min: 0, step: 10, unit: '$' },
    ],
    calculate: (values) => {
      const faceValue = Number(values.faceValue) || 1000;
      const couponRate = Number(values.couponRate) || 0;
      const years = Number(values.yearsToMaturity) || 10;
      const marketPrice = Number(values.marketPrice) || 1000;
      const annualCoupon = faceValue * (couponRate / 100);
      const currentYield = (annualCoupon / marketPrice) * 100;
      const totalCoupons = annualCoupon * years;
      const capitalGain = faceValue - marketPrice;
      const totalReturn = totalCoupons + capitalGain;
      return [
        { id: 'annualCoupon', label: 'Annual Coupon Payment', value: formatCurrency(annualCoupon), primary: false },
        { id: 'currentYield', label: 'Current Yield', value: formatPercent(currentYield), primary: true },
        { id: 'totalReturn', label: 'Total Return at Maturity', value: formatCurrency(totalReturn), primary: false },
      ];
    },
  },

  'mutual-fund-calculator': {
    id: 'mutual-fund-calculator',
    title: 'Mutual Fund Calculator',
    description: 'Calculate mutual fund returns and growth',
    icon: '📊',
    category: 'finance',
    keywords: ['mutual fund', 'investment returns', 'NAV'],
    inputs: [
      { id: 'initialInvestment', label: 'Initial Investment', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' },
      { id: 'monthlyContribution', label: 'Monthly Contribution', type: 'number', defaultValue: 500, min: 0, step: 50, unit: '$' },
      { id: 'expectedReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 8, min: 0, max: 30, step: 0.1, unit: '%' },
      { id: 'years', label: 'Investment Period', type: 'number', defaultValue: 15, min: 1, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const initial = Number(values.initialInvestment) || 0;
      const monthly = Number(values.monthlyContribution) || 0;
      const rate = Number(values.expectedReturn) || 0;
      const years = Number(values.years) || 0;
      const monthlyRate = rate / 100 / 12;
      const months = years * 12;
      
      const fvInitial = initial * Math.pow(1 + monthlyRate, months);
      const fvMonthly = monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
      const total = fvInitial + fvMonthly;
      const invested = initial + (monthly * months);
      const gains = total - invested;
      
      return [
        { id: 'total', label: 'Final Value', value: formatCurrency(total), primary: true },
        { id: 'invested', label: 'Total Invested', value: formatCurrency(invested), primary: false },
        { id: 'gains', label: 'Total Gains', value: formatCurrency(gains), primary: false },
      ];
    },
  },

  'ira-calculator': {
    id: 'ira-calculator',
    title: 'IRA Calculator',
    description: 'Plan your traditional IRA retirement savings',
    icon: '🏦',
    category: 'finance',
    keywords: ['ira', 'traditional ira', 'retirement', 'tax deferred'],
    inputs: [
      { id: 'currentBalance', label: 'Current IRA Balance', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'annualContribution', label: 'Annual Contribution', type: 'number', defaultValue: 6500, min: 0, max: 7000, step: 500, unit: '$' },
      { id: 'yearsToRetirement', label: 'Years to Retirement', type: 'number', defaultValue: 20, min: 1, step: 1, unit: 'years' },
      { id: 'expectedReturn', label: 'Expected Annual Return', type: 'number', defaultValue: 7, min: 0, max: 20, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const current = Number(values.currentBalance) || 0;
      const annual = Number(values.annualContribution) || 0;
      const years = Number(values.yearsToRetirement) || 20;
      const rate = Number(values.expectedReturn) || 7;
      
      const fvCurrent = current * Math.pow(1 + rate / 100, years);
      const fvAnnual = annual * ((Math.pow(1 + rate / 100, years) - 1) / (rate / 100));
      const total = fvCurrent + fvAnnual;
      const invested = current + (annual * years);
      const gains = total - invested;
      
      return [
        { id: 'total', label: 'IRA Value at Retirement', value: formatCurrency(total), primary: true },
        { id: 'invested', label: 'Total Contributions', value: formatCurrency(invested), primary: false },
        { id: 'gains', label: 'Investment Gains', value: formatCurrency(gains), primary: false },
      ];
    },
  },

  'rmd-calculator': {
    id: 'rmd-calculator',
    title: 'RMD Calculator',
    description: 'Calculate required minimum distributions from retirement accounts',
    icon: '📋',
    category: 'finance',
    keywords: ['rmd', 'required minimum distribution', 'retirement'],
    inputs: [
      { id: 'accountBalance', label: 'Account Balance (Dec 31 prior year)', type: 'number', defaultValue: 500000, min: 0, step: 1000, unit: '$' },
      { id: 'age', label: 'Your Age', type: 'number', defaultValue: 73, min: 72, max: 120, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const balance = Number(values.accountBalance) || 0;
      const age = Number(values.age) || 73;
      // IRS Uniform Lifetime Table distribution periods (simplified)
      const distributionPeriods: Record<number, number> = {
        72: 27.4, 73: 26.5, 74: 25.5, 75: 24.6, 76: 23.7,
        77: 22.9, 78: 22.0, 79: 21.1, 80: 20.2, 81: 19.4,
        82: 18.5, 83: 17.7, 84: 16.8, 85: 16.0, 86: 15.2,
        87: 14.4, 88: 13.7, 89: 12.9, 90: 12.2, 91: 11.5,
        92: 10.8, 93: 10.1, 94: 9.6, 95: 9.1, 96: 8.6,
        97: 8.1, 98: 7.6, 99: 7.1, 100: 6.7,
      };
      const period = distributionPeriods[age] || 6.7;
      const rmd = balance / period;
      return [
        { id: 'rmd', label: 'Required Minimum Distribution', value: formatCurrency(rmd), primary: true },
        { id: 'distributionPeriod', label: 'Distribution Period', value: period.toFixed(1) + ' years', primary: false },
      ];
    },
  },

  'vat-calculator': {
    id: 'vat-calculator',
    title: 'VAT Calculator',
    description: 'Calculate value added tax and net amount',
    icon: '🧾',
    category: 'finance',
    keywords: ['vat', 'value added tax', 'tax', 'eu'],
    inputs: [
      { id: 'netAmount', label: 'Net Amount (before VAT)', type: 'number', defaultValue: 1000, min: 0, step: 10, unit: '$' },
      { id: 'vatRate', label: 'VAT Rate', type: 'number', defaultValue: 20, min: 0, max: 50, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const net = Number(values.netAmount) || 0;
      const vatRate = Number(values.vatRate) || 20;
      const vatAmount = net * (vatRate / 100);
      const grossAmount = net + vatAmount;
      return [
        { id: 'vatAmount', label: 'VAT Amount', value: formatCurrency(vatAmount), primary: false },
        { id: 'grossAmount', label: 'Gross Amount (including VAT)', value: formatCurrency(grossAmount), primary: true },
      ];
    },
  },

  'depreciation-calculator': {
    id: 'depreciation-calculator',
    title: 'Depreciation Calculator',
    description: 'Calculate asset depreciation over time',
    icon: '📉',
    category: 'finance',
    keywords: ['depreciation', 'book value', 'straight line', 'declining balance'],
    inputs: [
      { id: 'cost', label: 'Asset Cost', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'salvageValue', label: 'Salvage Value', type: 'number', defaultValue: 5000, min: 0, step: 500, unit: '$' },
      { id: 'usefulLife', label: 'Useful Life', type: 'number', defaultValue: 10, min: 1, step: 1, unit: 'years' },
    ],
    calculate: (values) => {
      const cost = Number(values.cost) || 0;
      const salvage = Number(values.salvageValue) || 0;
      const life = Number(values.usefulLife) || 10;
      const depreciableAmount = cost - salvage;
      const annualDepreciation = depreciableAmount / life;
      const depreciationRate = (annualDepreciation / cost) * 100;
      return [
        { id: 'annualDepreciation', label: 'Annual Depreciation', value: formatCurrency(annualDepreciation), primary: true },
        { id: 'depreciationRate', label: 'Depreciation Rate', value: formatPercent(depreciationRate), primary: false },
        { id: 'totalDepreciation', label: 'Total Depreciation', value: formatCurrency(depreciableAmount), primary: false },
      ];
    },
  },

  'margin-calculator': {
    id: 'margin-calculator',
    title: 'Margin Calculator',
    description: 'Calculate profit margin and markup',
    icon: '💹',
    category: 'finance',
    keywords: ['margin', 'profit margin', 'markup', 'pricing'],
    inputs: [
      { id: 'cost', label: 'Cost', type: 'number', defaultValue: 100, min: 0, step: 1, unit: '$' },
      { id: 'sellingPrice', label: 'Selling Price', type: 'number', defaultValue: 150, min: 0, step: 1, unit: '$' },
    ],
    calculate: (values) => {
      const cost = Number(values.cost) || 0;
      const price = Number(values.sellingPrice) || 0;
      const profit = price - cost;
      const margin = cost > 0 ? (profit / price) * 100 : 0;
      const markup = cost > 0 ? (profit / cost) * 100 : 0;
      return [
        { id: 'profit', label: 'Profit', value: formatCurrency(profit), primary: true },
        { id: 'margin', label: 'Profit Margin', value: formatPercent(margin), primary: false },
        { id: 'markup', label: 'Markup', value: formatPercent(markup), primary: false },
      ];
    },
  },

  'commission-calculator': {
    id: 'commission-calculator',
    title: 'Commission Calculator',
    description: 'Calculate sales commission and net earnings',
    icon: '💼',
    category: 'finance',
    keywords: ['commission', 'sales', 'earnings', 'net'],
    inputs: [
      { id: 'salesAmount', label: 'Total Sales', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'commissionRate', label: 'Commission Rate', type: 'number', defaultValue: 5, min: 0, max: 50, step: 0.1, unit: '%' },
      { id: 'baseSalary', label: 'Base Salary', type: 'number', defaultValue: 3000, min: 0, step: 100, unit: '$' },
    ],
    calculate: (values) => {
      const sales = Number(values.salesAmount) || 0;
      const rate = Number(values.commissionRate) || 0;
      const base = Number(values.baseSalary) || 0;
      const commission = sales * (rate / 100);
      const total = base + commission;
      return [
        { id: 'commission', label: 'Commission Earned', value: formatCurrency(commission), primary: false },
        { id: 'total', label: 'Total Earnings', value: formatCurrency(total), primary: true },
      ];
    },
  },

  'discount-calculator': {
    id: 'discount-calculator',
    title: 'Discount Calculator',
    description: 'Calculate discounted prices and savings',
    icon: '🏷️',
    category: 'finance',
    keywords: ['discount', 'sale', 'savings', 'off', 'price'],
    inputs: [
      { id: 'originalPrice', label: 'Original Price', type: 'number', defaultValue: 100, min: 0, step: 1, unit: '$' },
      { id: 'discountPercent', label: 'Discount Percentage', type: 'number', defaultValue: 20, min: 0, max: 100, step: 1, unit: '%' },
    ],
    calculate: (values) => {
      const original = Number(values.originalPrice) || 0;
      const discount = Number(values.discountPercent) || 0;
      const savings = original * (discount / 100);
      const final = original - savings;
      return [
        { id: 'finalPrice', label: 'Final Price', value: formatCurrency(final), primary: true },
        { id: 'savings', label: 'You Save', value: formatCurrency(savings), primary: false },
      ];
    },
  },

  'percent-off-calculator': {
    id: 'percent-off-calculator',
    title: 'Percent Off Calculator',
    description: 'Calculate percentage off and final price',
    icon: '🏷️',
    category: 'finance',
    keywords: ['percent off', 'discount', 'sale', 'savings'],
    inputs: [
      { id: 'originalPrice', label: 'Original Price', type: 'number', defaultValue: 100, min: 0, step: 1, unit: '$' },
      { id: 'percentOff', label: 'Percent Off', type: 'number', defaultValue: 25, min: 0, max: 100, step: 1, unit: '%' },
    ],
    calculate: (values) => {
      const original = Number(values.originalPrice) || 0;
      const percentOff = Number(values.percentOff) || 0;
      const discount = original * (percentOff / 100);
      const final = original - discount;
      return [
        { id: 'finalPrice', label: 'Sale Price', value: formatCurrency(final), primary: true },
        { id: 'discount', label: 'Discount Amount', value: formatCurrency(discount), primary: false },
      ];
    },
  },

  'tip-calculator': {
    id: 'tip-calculator',
    title: 'Tip Calculator',
    description: 'Calculate tip amount and bill split',
    icon: '🍽️',
    category: 'finance',
    keywords: ['tip', 'gratuity', 'bill', 'split', 'restaurant'],
    inputs: [
      { id: 'billAmount', label: 'Bill Amount', type: 'number', defaultValue: 100, min: 0, step: 1, unit: '$' },
      { id: 'tipPercent', label: 'Tip Percentage', type: 'number', defaultValue: 18, min: 0, max: 50, step: 1, unit: '%' },
      { id: 'splitCount', label: 'Split Between', type: 'number', defaultValue: 1, min: 1, max: 20, step: 1, unit: 'people' },
    ],
    calculate: (values) => {
      const bill = Number(values.billAmount) || 0;
      const tipPercent = Number(values.tipPercent) || 18;
      const split = Number(values.splitCount) || 1;
      const tipAmount = bill * (tipPercent / 100);
      const total = bill + tipAmount;
      const perPerson = total / split;
      return [
        { id: 'tipAmount', label: 'Tip Amount', value: formatCurrency(tipAmount), primary: false },
        { id: 'total', label: 'Total Bill', value: formatCurrency(total), primary: true },
        { id: 'perPerson', label: `Per Person (${split})`, value: formatCurrency(perPerson), primary: false },
      ];
    },
  },

  'sales-tax-calculator': {
    id: 'sales-tax-calculator',
    title: 'Sales Tax Calculator',
    description: 'Calculate sales tax and total purchase cost',
    icon: '🧾',
    category: 'finance',
    keywords: ['sales tax', 'purchase', 'total', 'vat', 'gst'],
    inputs: [
      { id: 'purchaseAmount', label: 'Purchase Amount', type: 'number', defaultValue: 100, min: 0, step: 1, unit: '$' },
      { id: 'taxRate', label: 'Sales Tax Rate', type: 'number', defaultValue: 8.25, min: 0, max: 20, step: 0.01, unit: '%' },
    ],
    calculate: (values) => {
      const amount = Number(values.purchaseAmount) || 0;
      const taxRate = Number(values.taxRate) || 0;
      const tax = amount * (taxRate / 100);
      const total = amount + tax;
      return [
        { id: 'tax', label: 'Sales Tax', value: formatCurrency(tax), primary: false },
        { id: 'total', label: 'Total Cost', value: formatCurrency(total), primary: true },
      ];
    },
  },
};

// Finance Calculator Configs - Payment Calculator
const paymentCalculatorConfig: Record<string, CalculatorConfig> = {
  'payment-calculator': {
    id: 'payment-calculator',
    title: 'Payment Calculator',
    description: 'Calculate monthly loan payment based on principal, rate, and term',
    icon: '💵',
    category: 'finance',
    keywords: ['payment', 'monthly', 'loan', 'installment'],
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 1, max: 40, unit: 'years' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.term) || 0;
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = payment * numPayments;
      const totalInterest = totalPayment - principal;
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Amortization Calculator
const amortizationCalculatorConfig: Record<string, CalculatorConfig> = {
  'amortization-calculator': {
    id: 'amortization-calculator',
    title: 'Amortization Calculator',
    description: 'Generate a full amortization schedule for your loan',
    icon: '📋',
    category: 'finance',
    keywords: ['amortization', 'schedule', 'loan', 'principal', 'interest'],
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 1, max: 40, unit: 'years' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.term) || 0;
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = payment * numPayments;
      const totalInterest = totalPayment - principal;
      const firstYearInterest = Math.min(numPayments, 12) * (principal * monthlyRate);
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'firstYearInterest', label: 'Interest (Year 1)', value: formatCurrency(firstYearInterest) },
      ];
    },
  },
};

// Mortgage Payoff Calculator
const mortgagePayoffCalculatorConfig: Record<string, CalculatorConfig> = {
  'mortgage-payoff-calculator': {
    id: 'mortgage-payoff-calculator',
    title: 'Mortgage Payoff Calculator',
    description: 'Calculate how to pay off your mortgage early',
    icon: '🏠',
    category: 'finance',
    keywords: ['mortgage', 'payoff', 'early', 'extra payment'],
    inputs: [
      { id: 'principal', label: 'Remaining Balance', type: 'number', defaultValue: 200000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'remainingTerm', label: 'Remaining Term', type: 'number', defaultValue: 25, min: 1, max: 40, unit: 'years' },
      { id: 'extraPayment', label: 'Extra Monthly Payment', type: 'number', defaultValue: 100, min: 0, step: 50, unit: '$' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.remainingTerm) || 0;
      const extra = Number(values.extraPayment) || 0;
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = monthlyPayment * numPayments;
      const totalInterest = totalPayment - principal;
      
      // Calculate with extra payments
      let balance = principal;
      let months = 0;
      let totalWithExtra = 0;
      while (balance > 0 && months < numPayments * 2) {
        const interest = balance * monthlyRate;
        const principalPaid = (monthlyPayment + extra) - interest;
        balance -= principalPaid;
        totalWithExtra += (monthlyPayment + extra);
        months++;
      }
      const yearsSaved = (numPayments - months) / 12;
      const interestSaved = totalInterest - (totalWithExtra - principal);
      
      return [
        { id: 'originalPayoff', label: 'Original Payoff', value: `${years} years` },
        { id: 'newPayoff', label: 'New Payoff', value: `${Math.floor(months / 12)} years, ${months % 12} months` },
        { id: 'timeSaved', label: 'Time Saved', value: `${yearsSaved.toFixed(1)} years` },
        { id: 'interestSaved', label: 'Interest Saved', value: formatCurrency(Math.max(0, interestSaved)), primary: true },
      ];
    },
  },
};

// 401K Calculator
const k401CalculatorConfig: Record<string, CalculatorConfig> = {
  '401k-calculator': {
    id: '401k-calculator',
    title: '401K Calculator',
    description: 'Calculate your 401K retirement savings growth',
    icon: '🏦',
    category: 'finance',
    keywords: ['401k', 'retirement', '401', 'employer', 'matching'],
    inputs: [
      { id: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 30, min: 18, max: 80, unit: 'years' },
      { id: 'retirementAge', label: 'Retirement Age', type: 'number', defaultValue: 65, min: 40, max: 100, unit: 'years' },
      { id: 'currentBalance', label: 'Current 401K Balance', type: 'number', defaultValue: 10000, min: 0, step: 1000, unit: '$' },
      { id: 'annualContribution', label: 'Annual Contribution', type: 'number', defaultValue: 5000, min: 0, step: 500, unit: '$' },
      { id: 'employerMatch', label: 'Employer Match %', type: 'number', defaultValue: 3, min: 0, max: 10, step: 0.5, unit: '%' },
      { id: 'salary', label: 'Annual Salary', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'returnRate', label: 'Expected Return', type: 'number', defaultValue: 7, min: 0, max: 20, step: 0.5, unit: '%' },
    ],
    calculate: (values) => {
      const currentAge = Number(values.currentAge) || 30;
      const retirementAge = Number(values.retirementAge) || 65;
      const currentBalance = Number(values.currentBalance) || 0;
      const annualContribution = Number(values.annualContribution) || 0;
      const salary = Number(values.salary) || 0;
      const matchPercent = Number(values.employerMatch) || 0;
      const returnRate = Number(values.returnRate) || 0;
      
      const years = retirementAge - currentAge;
      const annualMatch = salary * (matchPercent / 100);
      const totalAnnual = annualContribution + annualMatch;
      const r = returnRate / 100;
      
      const futureValue = currentBalance * Math.pow(1 + r, years) + 
        totalAnnual * ((Math.pow(1 + r, years) - 1) / r);
      const totalContributed = currentBalance + (totalAnnual * years);
      const totalInterest = futureValue - totalContributed;
      
      return [
        { id: 'futureValue', label: 'Projected Balance', value: formatCurrency(futureValue), primary: true },
        { id: 'totalContributed', label: 'Total Contributed', value: formatCurrency(totalContributed) },
        { id: 'totalInterest', label: 'Total Growth', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Interest Rate Calculator
const interestRateCalculatorConfig: Record<string, CalculatorConfig> = {
  'interest-rate-calculator': {
    id: 'interest-rate-calculator',
    title: 'Interest Rate Calculator',
    description: 'Calculate interest rate from loan details',
    icon: '📊',
    category: 'finance',
    keywords: ['interest rate', 'apr', 'loan rate', 'calculate rate'],
    inputs: [
      { id: 'principal', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 1000, unit: '$' },
      { id: 'monthlyPayment', label: 'Monthly Payment', type: 'number', defaultValue: 1500, min: 10, step: 50, unit: '$' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 1, max: 40, unit: 'years' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const payment = Number(values.monthlyPayment) || 0;
      const years = Number(values.term) || 0;
      const numPayments = years * 12;
      
      let rate = 0.1;
      for (let i = 0; i < 100; i++) {
        const r = rate / 100 / 12;
        const calcPayment = principal * (r * Math.pow(1 + r, numPayments)) / (Math.pow(1 + r, numPayments) - 1);
        if (calcPayment > payment) break;
        rate += 0.01;
      }
      
      const apr = rate * 12;
      const totalPayment = payment * numPayments;
      const totalInterest = totalPayment - principal;
      
      return [
        { id: 'rate', label: 'Interest Rate', value: `${rate.toFixed(3)}%` },
        { id: 'apr', label: 'APR', value: `${apr.toFixed(2)}%`, primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// House Affordability Calculator
const houseAffordabilityCalculatorConfig: Record<string, CalculatorConfig> = {
  'house-affordability-calculator': {
    id: 'house-affordability-calculator',
    title: 'House Affordability Calculator',
    description: 'Calculate how much house you can afford',
    icon: '🏡',
    category: 'finance',
    keywords: ['affordability', 'home buying', 'house budget', 'mortgage qualification'],
    inputs: [
      { id: 'annualIncome', label: 'Annual Income', type: 'number', defaultValue: 75000, min: 0, step: 1000, unit: '$' },
      { id: 'monthlyDebt', label: 'Monthly Debt Payments', type: 'number', defaultValue: 500, min: 0, step: 50, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 60000, min: 0, step: 1000, unit: '$' },
      { id: 'interestRate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'loanTerm', label: 'Loan Term', type: 'number', defaultValue: 30, min: 10, max: 40, unit: 'years' },
      { id: 'propertyTax', label: 'Annual Property Tax', type: 'number', defaultValue: 3600, min: 0, step: 100, unit: '$' },
      { id: 'insurance', label: 'Annual Insurance', type: 'number', defaultValue: 1200, min: 0, step: 100, unit: '$' },
    ],
    calculate: (values) => {
      const income = Number(values.annualIncome) || 0;
      const debt = Number(values.monthlyDebt) || 0;
      const downPayment = Number(values.downPayment) || 0;
      const rate = Number(values.interestRate) || 0;
      const years = Number(values.loanTerm) || 30;
      const tax = Number(values.propertyTax) || 0;
      const insurance = Number(values.insurance) || 0;
      
      const monthlyIncome = income / 12;
      const maxMonthly = monthlyIncome * 0.28;
      const maxDti = monthlyIncome * 0.36 - debt;
      const maxPayment = Math.min(maxMonthly, maxDti);
      
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      const monthlyTax = tax / 12;
      const monthlyIns = insurance / 12;
      const maxPrincipal = maxPayment - monthlyTax - monthlyIns;
      
      const loanAmount = maxPrincipal * (Math.pow(1 + monthlyRate, numPayments) - 1) / (monthlyRate * Math.pow(1 + monthlyRate, numPayments));
      const totalPrice = loanAmount + downPayment;
      
      return [
        { id: 'maxPrice', label: 'Max Home Price', value: formatCurrency(totalPrice), primary: true },
        { id: 'loanAmount', label: 'Loan Amount', value: formatCurrency(loanAmount) },
        { id: 'downPayment', label: 'Down Payment', value: formatCurrency(downPayment) },
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(maxPayment) },
      ];
    },
  },
};

// Rent Calculator
const rentCalculatorConfig: Record<string, CalculatorConfig> = {
  'rent-calculator': {
    id: 'rent-calculator',
    title: 'Rent Calculator',
    description: 'Calculate monthly rent costs and compare options',
    icon: '🏠',
    category: 'finance',
    keywords: ['rent', 'monthly rent', 'housing', 'apartment'],
    inputs: [
      { id: 'monthlyRent', label: 'Monthly Rent', type: 'number', defaultValue: 2000, min: 100, step: 50, unit: '$' },
      { id: 'annualIncrease', label: 'Annual Rent Increase', type: 'number', defaultValue: 3, min: 0, max: 20, step: 0.5, unit: '%' },
      { id: 'leaseTerm', label: 'Lease Term', type: 'number', defaultValue: 12, min: 1, max: 60, unit: 'months' },
      { id: 'deposit', label: 'Security Deposit', type: 'number', defaultValue: 2000, min: 0, step: 100, unit: '$' },
    ],
    calculate: (values) => {
      const rent = Number(values.monthlyRent) || 0;
      const increase = Number(values.annualIncrease) || 0;
      const months = Number(values.leaseTerm) || 12;
      const deposit = Number(values.deposit) || 0;
      
      let totalRent = 0;
      let currentRent = rent;
      for (let i = 0; i < months; i++) {
        totalRent += currentRent;
        if (i > 0 && i % 12 === 0) {
          currentRent *= (1 + increase / 100);
        }
      }
      const monthlyAverage = totalRent / months;
      
      return [
        { id: 'totalRent', label: 'Total Rent', value: formatCurrency(totalRent), primary: true },
        { id: 'monthlyAvg', label: 'Monthly Average', value: formatCurrency(monthlyAverage) },
        { id: 'deposit', label: 'Security Deposit', value: formatCurrency(deposit) },
        { id: 'upfront', label: 'Upfront Cost', value: formatCurrency(deposit + rent) },
      ];
    },
  },
};

// Marriage Tax Calculator
const marriageTaxCalculatorConfig: Record<string, CalculatorConfig> = {
  'marriage-tax-calculator': {
    id: 'marriage-tax-calculator',
    title: 'Marriage Tax Calculator',
    description: 'Calculate the tax impact of getting married',
    icon: '💍',
    category: 'finance',
    keywords: ['marriage tax', 'married filing', 'tax bracket', 'wedding'],
    inputs: [
      { id: 'income1', label: 'First Income', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'income2', label: 'Second Income', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
    ],
    calculate: (values) => {
      const income1 = Number(values.income1) || 0;
      const income2 = Number(values.income2) || 0;
      const combined = income1 + income2;
      const single1 = income1;
      const single2 = income2;
      
      // Simplified tax brackets (2024)
      const brackets = [11600, 47150, 100525, 191950, 243725, 609350];
      const rates = [0.10, 0.12, 0.22, 0.24, 0.32, 0.35, 0.37];
      
      const calcTax = (income: number) => {
        let tax = 0;
        let prev = 0;
        for (let i = 0; i < brackets.length; i++) {
          if (income > brackets[i]) {
            tax += (brackets[i] - prev) * rates[i];
            prev = brackets[i];
          } else {
            tax += (income - prev) * rates[i];
            break;
          }
        }
        if (income > brackets[brackets.length - 1]) {
          tax += (income - brackets[brackets.length - 1]) * rates[rates.length - 1];
        }
        return tax;
      };
      
      const singleTotal = calcTax(single1) + calcTax(single2);
      const marriedTotal = calcTax(combined);
      const penalty = marriedTotal - singleTotal;
      
      return [
        { id: 'combinedIncome', label: 'Combined Income', value: formatCurrency(combined) },
        { id: 'marriedTax', label: 'Married Filing', value: formatCurrency(marriedTotal) },
        { id: 'singleTax', label: 'If Single', value: formatCurrency(singleTotal) },
        { id: 'penalty', label: penalty > 0 ? 'Marriage Penalty' : 'Marriage Bonus', value: formatCurrency(Math.abs(penalty)), primary: true },
      ];
    },
  },
};

// Pension Calculator
const pensionCalculatorConfig: Record<string, CalculatorConfig> = {
  'pension-calculator': {
    id: 'pension-calculator',
    title: 'Pension Calculator',
    description: 'Calculate your expected pension income',
    icon: '🏦',
    category: 'finance',
    keywords: ['pension', 'retirement income', 'annuity', 'pension plan'],
    inputs: [
      { id: 'currentAge', label: 'Current Age', type: 'number', defaultValue: 45, min: 18, max: 80, unit: 'years' },
      { id: 'retirementAge', label: 'Retirement Age', type: 'number', defaultValue: 65, min: 50, max: 80, unit: 'years' },
      { id: 'yearsWorked', label: 'Years Worked', type: 'number', defaultValue: 15, min: 1, max: 50, unit: 'years' },
      { id: 'salary', label: 'Average Salary', type: 'number', defaultValue: 60000, min: 0, step: 1000, unit: '$' },
      { id: 'pensionRate', label: 'Pension Rate', type: 'number', defaultValue: 2, min: 0.5, max: 5, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const years = Number(values.yearsWorked) || 0;
      const salary = Number(values.salary) || 0;
      const rate = Number(values.pensionRate) || 0;
      
      const annualPension = salary * (rate / 100) * (years / 25);
      const monthlyPension = annualPension / 12;
      
      return [
        { id: 'annualPension', label: 'Annual Pension', value: formatCurrency(annualPension), primary: true },
        { id: 'monthlyPension', label: 'Monthly Pension', value: formatCurrency(monthlyPension) },
        { id: 'yearsWorked', label: 'Years of Service', value: `${years} years` },
      ];
    },
  },
};

// Annuity Calculator
const annuityCalculatorConfig: Record<string, CalculatorConfig> = {
  'annuity-calculator': {
    id: 'annuity-calculator',
    title: 'Annuity Calculator',
    description: 'Calculate the future value of an annuity',
    icon: '💰',
    category: 'finance',
    keywords: ['annuity', 'future value', 'periodic payment', 'investment'],
    inputs: [
      { id: 'payment', label: 'Periodic Payment', type: 'number', defaultValue: 500, min: 0, step: 50, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 5, min: 0, max: 30, step: 0.1, unit: '%' },
      { id: 'years', label: 'Number of Years', type: 'number', defaultValue: 20, min: 1, max: 50 },
      { id: 'frequency', label: 'Payment Frequency', type: 'select', defaultValue: 12, options: [
        { value: 1, label: 'Annually' },
        { value: 4, label: 'Quarterly' },
        { value: 12, label: 'Monthly' },
      ]},
    ],
    calculate: (values) => {
      const payment = Number(values.payment) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.years) || 0;
      const freq = Number(values.frequency) || 12;
      
      const r = rate / 100 / freq;
      const n = years * freq;
      
      const futureValue = payment * ((Math.pow(1 + r, n) - 1) / r);
      const totalPayments = payment * n;
      const totalInterest = futureValue - totalPayments;
      
      return [
        { id: 'futureValue', label: 'Future Value', value: formatCurrency(futureValue), primary: true },
        { id: 'totalPayments', label: 'Total Payments', value: formatCurrency(totalPayments) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Annuity Payout Calculator
const annuityPayoutCalculatorConfig: Record<string, CalculatorConfig> = {
  'annuity-payout-calculator': {
    id: 'annuity-payout-calculator',
    title: 'Annuity Payout Calculator',
    description: 'Calculate annuity payout amounts',
    icon: '💵',
    category: 'finance',
    keywords: ['annuity payout', 'withdrawal', 'income annuity', 'payment'],
    inputs: [
      { id: 'principal', label: 'Annuity Value', type: 'number', defaultValue: 100000, min: 1000, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'years', label: 'Payout Duration', type: 'number', defaultValue: 20, min: 1, max: 40, unit: 'years' },
    ],
    calculate: (values) => {
      const principal = Number(values.principal) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.years) || 0;
      
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      
      const payment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayout = payment * numPayments;
      const totalInterest = totalPayout - principal;
      
      return [
        { id: 'monthlyPayout', label: 'Monthly Payout', value: formatCurrency(payment), primary: true },
        { id: 'totalPayout', label: 'Total Payout', value: formatCurrency(totalPayout) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Credit Cards Payoff Calculator
const creditCardsPayoffCalculatorConfig: Record<string, CalculatorConfig> = {
  'credit-cards-payoff-calculator': {
    id: 'credit-cards-payoff-calculator',
    title: 'Credit Cards Payoff Calculator',
    description: 'Calculate how to pay off credit card debt',
    icon: '💳',
    category: 'finance',
    keywords: ['credit card', 'debt payoff', 'credit debt', 'balance'],
    inputs: [
      { id: 'balance', label: 'Credit Card Balance', type: 'number', defaultValue: 10000, min: 100, step: 100, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 20, min: 0, max: 50, step: 0.1, unit: '%' },
      { id: 'monthlyPayment', label: 'Monthly Payment', type: 'number', defaultValue: 300, min: 50, step: 25, unit: '$' },
    ],
    calculate: (values) => {
      const balance = Number(values.balance) || 0;
      const rate = Number(values.rate) || 0;
      const payment = Number(values.monthlyPayment) || 0;
      
      const monthlyRate = rate / 100 / 12;
      let months = 0;
      let totalPaid = 0;
      let currentBalance = balance;
      
      while (currentBalance > 0 && months < 600) {
        const interest = currentBalance * monthlyRate;
        const principal = payment - interest;
        if (principal <= 0) break;
        currentBalance -= principal;
        totalPaid += payment;
        months++;
      }
      
      const totalInterest = totalPaid - balance;
      const years = months / 12;
      
      return [
        { id: 'months', label: 'Months to Payoff', value: `${months} months` },
        { id: 'years', label: 'Years to Payoff', value: `${years.toFixed(1)} years` },
        { id: 'totalPaid', label: 'Total Paid', value: formatCurrency(totalPaid), primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Debt Payoff Calculator
const debtPayoffCalculatorConfig: Record<string, CalculatorConfig> = {
  'debt-payoff-calculator': {
    id: 'debt-payoff-calculator',
    title: 'Debt Payoff Calculator',
    description: 'Calculate debt payoff strategies',
    icon: '📋',
    category: 'finance',
    keywords: ['debt', 'payoff', 'debt free', 'loan payoff'],
    inputs: [
      { id: 'totalDebt', label: 'Total Debt', type: 'number', defaultValue: 30000, min: 100, step: 500, unit: '$' },
      { id: 'rate', label: 'Average Interest Rate', type: 'number', defaultValue: 15, min: 0, max: 40, step: 0.1, unit: '%' },
      { id: 'monthlyBudget', label: 'Monthly Budget', type: 'number', defaultValue: 500, min: 50, step: 25, unit: '$' },
    ],
    calculate: (values) => {
      const debt = Number(values.totalDebt) || 0;
      const rate = Number(values.rate) || 0;
      const budget = Number(values.monthlyBudget) || 0;
      
      const monthlyRate = rate / 100 / 12;
      
      // Check if minimum payment covers interest
      const minPayment = debt * monthlyRate;
      if (budget <= minPayment) {
        return [
          { id: 'warning', label: 'Warning', value: 'Payment too low to cover interest', primary: true },
          { id: 'minPayment', label: 'Minimum Payment', value: formatCurrency(minPayment) },
        ];
      }
      
      let months = 0;
      let totalPaid = 0;
      let balance = debt;
      
      while (balance > 0 && months < 600) {
        const interest = balance * monthlyRate;
        const principal = budget - interest;
        balance -= principal;
        totalPaid += budget;
        months++;
      }
      
      const totalInterest = totalPaid - debt;
      
      return [
        { id: 'months', label: 'Months to Payoff', value: `${months} months` },
        { id: 'totalPaid', label: 'Total Paid', value: formatCurrency(totalPaid), primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Debt Consolidation Calculator
const debtConsolidationCalculatorConfig: Record<string, CalculatorConfig> = {
  'debt-consolidation-calculator': {
    id: 'debt-consolidation-calculator',
    title: 'Debt Consolidation Calculator',
    description: 'Compare debt consolidation options',
    icon: '🔗',
    category: 'finance',
    keywords: ['debt consolidation', 'combine debt', 'refinance', 'consolidate'],
    inputs: [
      { id: 'totalDebt', label: 'Total Debt', type: 'number', defaultValue: 30000, min: 1000, step: 500, unit: '$' },
      { id: 'currentRate', label: 'Current Avg Rate', type: 'number', defaultValue: 22, min: 0, max: 50, step: 0.5, unit: '%' },
      { id: 'currentPayment', label: 'Current Monthly Payment', type: 'number', defaultValue: 700, min: 50, step: 25, unit: '$' },
      { id: 'consolidationRate', label: 'Consolidation Rate', type: 'number', defaultValue: 12, min: 0, max: 30, step: 0.5, unit: '%' },
      { id: 'consolidationTerm', label: 'Consolidation Term', type: 'number', defaultValue: 60, min: 12, max: 120, unit: 'months' },
    ],
    calculate: (values) => {
      const debt = Number(values.totalDebt) || 0;
      void Number(values.currentRate); // Current rate available for future comparison
      const currentPayment = Number(values.currentPayment) || 0;
      const newRate = Number(values.consolidationRate) || 0;
      const newTerm = Number(values.consolidationTerm) || 60;
      
      const monthlyRate = newRate / 100 / 12;
      const newPayment = debt * (monthlyRate * Math.pow(1 + monthlyRate, newTerm)) / (Math.pow(1 + monthlyRate, newTerm) - 1);
      
      const currentMonths = Math.ceil(debt / currentPayment);
      const currentTotal = currentMonths * currentPayment;
      const newTotal = newPayment * newTerm;
      const savings = currentTotal - newTotal;
      const yearsSaved = (currentMonths - newTerm) / 12;
      
      return [
        { id: 'newPayment', label: 'New Monthly Payment', value: formatCurrency(newPayment), primary: true },
        { id: 'savings', label: 'Total Savings', value: formatCurrency(Math.max(0, savings)) },
        { id: 'timeSaved', label: 'Time Saved', value: `${Math.max(0, yearsSaved).toFixed(1)} years` },
      ];
    },
  },
};

// Repayment Calculator
const repaymentCalculatorConfig: Record<string, CalculatorConfig> = {
  'repayment-calculator': {
    id: 'repayment-calculator',
    title: 'Repayment Calculator',
    description: 'Calculate loan repayment details',
    icon: '💰',
    category: 'finance',
    keywords: ['repayment', 'loan payoff', 'principal', 'interest'],
    inputs: [
      { id: 'loanAmount', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 1, max: 40, unit: 'years' },
      { id: 'extraPayment', label: 'Extra Monthly Payment', type: 'number', defaultValue: 0, min: 0, step: 50, unit: '$' },
    ],
    calculate: (values) => {
      const principal = Number(values.loanAmount) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.term) || 0;
      const extra = Number(values.extraPayment) || 0;
      
      const monthlyRate = rate / 100 / 12;
      const numPayments = years * 12;
      const basePayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalBase = basePayment * numPayments;
      const totalInterest = totalBase - principal;
      
      // With extra payments
      let balance = principal;
      let months = 0;
      let totalWithExtra = 0;
      while (balance > 0 && months < numPayments * 2) {
        const interest = balance * monthlyRate;
        const payment = basePayment + extra;
        balance -= (payment - interest);
        totalWithExtra += payment;
        months++;
      }
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(basePayment), primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'newTerm', label: 'New Term', value: `${Math.floor(months / 12)} years, ${months % 12} months` },
        { id: 'interestSaved', label: 'Interest Saved', value: formatCurrency(Math.max(0, totalInterest - (totalWithExtra - principal))) },
      ];
    },
  },
};

// College Cost Calculator
const collegeCostCalculatorConfig: Record<string, CalculatorConfig> = {
  'college-cost-calculator': {
    id: 'college-cost-calculator',
    title: 'College Cost Calculator',
    description: 'Calculate total college education costs',
    icon: '🎓',
    category: 'finance',
    keywords: ['college', 'tuition', 'education cost', 'university'],
    inputs: [
      { id: 'annualTuition', label: 'Annual Tuition', type: 'number', defaultValue: 30000, min: 0, step: 500, unit: '$' },
      { id: 'years', label: 'Years of Study', type: 'number', defaultValue: 4, min: 1, max: 10, unit: 'years' },
      { id: 'roomBoard', label: 'Room & Board (Year)', type: 'number', defaultValue: 15000, min: 0, step: 500, unit: '$' },
      { id: 'books', label: 'Books & Supplies (Year)', type: 'number', defaultValue: 2000, min: 0, step: 100, unit: '$' },
      { id: 'inflation', label: 'Annual Tuition Increase', type: 'number', defaultValue: 5, min: 0, max: 15, step: 0.5, unit: '%' },
    ],
    calculate: (values) => {
      const tuition = Number(values.annualTuition) || 0;
      const years = Number(values.years) || 4;
      const roomBoard = Number(values.roomBoard) || 0;
      const books = Number(values.books) || 0;
      const inflation = Number(values.inflation) || 0;
      
      let totalCost = 0;
      for (let i = 0; i < years; i++) {
        const yearTuition = tuition * Math.pow(1 + inflation / 100, i);
        totalCost += yearTuition + roomBoard + books;
      }
      const annualCost = tuition + roomBoard + books;
      
      return [
        { id: 'totalCost', label: 'Total Cost', value: formatCurrency(totalCost), primary: true },
        { id: 'annualCost', label: 'First Year Cost', value: formatCurrency(annualCost) },
        { id: 'costPerYear', label: 'Avg Annual Cost', value: formatCurrency(totalCost / years) },
      ];
    },
  },
};

// Auto Lease Calculator
const autoLeaseCalculatorConfig: Record<string, CalculatorConfig> = {
  'auto-lease-calculator': {
    id: 'auto-lease-calculator',
    title: 'Auto Lease Calculator',
    description: 'Calculate monthly lease payments',
    icon: '🚗',
    category: 'finance',
    keywords: ['auto lease', 'car lease', 'vehicle lease', 'lease payment'],
    inputs: [
      { id: 'vehiclePrice', label: 'Vehicle Price', type: 'number', defaultValue: 35000, min: 5000, step: 500, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 3500, min: 0, step: 500, unit: '$' },
      { id: 'tradeIn', label: 'Trade-In Value', type: 'number', defaultValue: 0, min: 0, step: 500, unit: '$' },
      { id: 'residual', label: 'Residual Value %', type: 'number', defaultValue: 50, min: 20, max: 80, step: 5, unit: '%' },
      { id: 'leaseTerm', label: 'Lease Term', type: 'number', defaultValue: 36, min: 12, max: 60, unit: 'months' },
      { id: 'interestRate', label: 'Money Factor', type: 'number', defaultValue: 0.0025, min: 0, max: 0.01, step: 0.0001 },
    ],
    calculate: (values) => {
      const price = Number(values.vehiclePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const tradeIn = Number(values.tradeIn) || 0;
      const residual = Number(values.residual) || 50;
      const term = Number(values.leaseTerm) || 36;
      const moneyFactor = Number(values.interestRate) || 0.0025;
      
      const netCap = price - down - tradeIn;
      const residualValue = price * (residual / 100);
      const depreciation = (netCap - residualValue) / term;
      const financeCharge = (netCap + residualValue) * moneyFactor;
      const monthlyPayment = depreciation + financeCharge;
      const totalLease = (monthlyPayment * term) + down + tradeIn;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(monthlyPayment), primary: true },
        { id: 'totalLease', label: 'Total Lease Cost', value: formatCurrency(totalLease) },
        { id: 'residualValue', label: 'Residual Value', value: formatCurrency(residualValue) },
      ];
    },
  },
};

// Average Return Calculator
const averageReturnCalculatorConfig: Record<string, CalculatorConfig> = {
  'average-return-calculator': {
    id: 'average-return-calculator',
    title: 'Average Return Calculator',
    description: 'Calculate average investment returns',
    icon: '📈',
    category: 'finance',
    keywords: ['average return', 'investment return', 'cagr', 'roi'],
    inputs: [
      { id: 'initialValue', label: 'Initial Investment', type: 'number', defaultValue: 10000, min: 1, step: 1000, unit: '$' },
      { id: 'finalValue', label: 'Final Value', type: 'number', defaultValue: 20000, min: 1, step: 1000, unit: '$' },
      { id: 'years', label: 'Investment Period', type: 'number', defaultValue: 10, min: 1, max: 50, unit: 'years' },
    ],
    calculate: (values) => {
      const initial = Number(values.initialValue) || 0;
      const final = Number(values.finalValue) || 0;
      const years = Number(values.years) || 1;
      
      const totalReturn = ((final - initial) / initial) * 100;
      const cagr = (Math.pow(final / initial, 1 / years) - 1) * 100;
      const annualized = cagr;
      
      return [
        { id: 'totalReturn', label: 'Total Return', value: formatPercent(totalReturn), primary: true },
        { id: 'cagr', label: 'CAGR', value: formatPercent(annualized) },
        { id: 'absoluteReturn', label: 'Absolute Return', value: formatCurrency(final - initial) },
      ];
    },
  },
};

// Business Loan Calculator
const businessLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'business-loan-calculator': {
    id: 'business-loan-calculator',
    title: 'Business Loan Calculator',
    description: 'Calculate business loan payments',
    icon: '🏢',
    category: 'finance',
    keywords: ['business loan', 'commercial loan', 'sba', 'startup loan'],
    inputs: [
      { id: 'loanAmount', label: 'Loan Amount', type: 'number', defaultValue: 100000, min: 5000, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 8, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 60, min: 6, max: 120, unit: 'months' },
      { id: 'fees', label: 'Origination Fee %', type: 'number', defaultValue: 2, min: 0, max: 10, step: 0.25, unit: '%' },
    ],
    calculate: (values) => {
      const amount = Number(values.loanAmount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 60;
      const feesPercent = Number(values.fees) || 0;
      
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      const totalInterest = totalPayment - amount;
      const fees = amount * (feesPercent / 100);
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'fees', label: 'Origination Fee', value: formatCurrency(fees) },
      ];
    },
  },
};

// Debt-to-Income Calculator
const debtToIncomeCalculatorConfig: Record<string, CalculatorConfig> = {
  'debt-to-income-calculator': {
    id: 'debt-to-income-calculator',
    title: 'Debt-to-Income Calculator',
    description: 'Calculate your debt-to-income ratio',
    icon: '📊',
    category: 'finance',
    keywords: ['dti', 'debt to income', 'debt ratio', 'qualification'],
    inputs: [
      { id: 'monthlyIncome', label: 'Monthly Gross Income', type: 'number', defaultValue: 5000, min: 100, step: 100, unit: '$' },
      { id: 'rentMortgage', label: 'Rent/Mortgage', type: 'number', defaultValue: 1500, min: 0, step: 50, unit: '$' },
      { id: 'carPayment', label: 'Car Payment', type: 'number', defaultValue: 400, min: 0, step: 50, unit: '$' },
      { id: 'creditCards', label: 'Credit Card Min Payment', type: 'number', defaultValue: 200, min: 0, step: 25, unit: '$' },
      { id: 'otherDebt', label: 'Other Monthly Debt', type: 'number', defaultValue: 200, min: 0, step: 50, unit: '$' },
    ],
    calculate: (values) => {
      const income = Number(values.monthlyIncome) || 0;
      const rent = Number(values.rentMortgage) || 0;
      const car = Number(values.carPayment) || 0;
      const cards = Number(values.creditCards) || 0;
      const other = Number(values.otherDebt) || 0;
      
      const totalDebt = rent + car + cards + other;
      const dti = (totalDebt / income) * 100;
      const frontEnd = (rent / income) * 100;
      const backEnd = ((rent + car + cards + other) / income) * 100;
      
      let status: string;
      if (dti < 15) status = 'Excellent';
      else if (dti < 28) status = 'Good';
      else if (dti < 36) status = 'Fair';
      else if (dti < 43) status = 'Risky';
      else status = 'Poor';
      
      return [
        { id: 'dti', label: 'DTI Ratio', value: `${dti.toFixed(1)}%`, primary: true },
        { id: 'frontEnd', label: 'Front-End Ratio', value: `${frontEnd.toFixed(1)}%` },
        { id: 'backEnd', label: 'Back-End Ratio', value: `${backEnd.toFixed(1)}%` },
        { id: 'status', label: 'Status', value: status },
        { id: 'totalDebt', label: 'Total Monthly Debt', value: formatCurrency(totalDebt) },
      ];
    },
  },
};

// Real Estate Calculator
const realEstateCalculatorConfig: Record<string, CalculatorConfig> = {
  'real-estate-calculator': {
    id: 'real-estate-calculator',
    title: 'Real Estate Calculator',
    description: 'Analyze real estate investments',
    icon: '🏘️',
    category: 'finance',
    keywords: ['real estate', 'investment property', 'rental', 'property'],
    inputs: [
      { id: 'purchasePrice', label: 'Purchase Price', type: 'number', defaultValue: 300000, min: 10000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 60000, min: 0, step: 5000, unit: '$' },
      { id: 'rent', label: 'Monthly Rent', type: 'number', defaultValue: 2500, min: 0, step: 100, unit: '$' },
      { id: 'expenses', label: 'Monthly Expenses', type: 'number', defaultValue: 1500, min: 0, step: 100, unit: '$' },
      { id: 'appreciation', label: 'Annual Appreciation', type: 'number', defaultValue: 3, min: -5, max: 15, step: 0.5, unit: '%' },
    ],
    calculate: (values) => {
      const price = Number(values.purchasePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rent = Number(values.rent) || 0;
      const expenses = Number(values.expenses) || 0;
      const appreciation = Number(values.appreciation) || 0;
      
      const loan = price - down;
      const monthlyCashFlow = rent - expenses;
      const annualCashFlow = monthlyCashFlow * 12;
      const cashOnCash = (annualCashFlow / down) * 100;
      const roi5 = (((price * Math.pow(1 + appreciation / 100, 5)) - loan - price + annualCashFlow * 5) / down) * 100;
      
      return [
        { id: 'cashFlow', label: 'Monthly Cash Flow', value: formatCurrency(monthlyCashFlow), primary: true },
        { id: 'cashOnCash', label: 'Cash-on-Cash Return', value: formatPercent(cashOnCash) },
        { id: 'roi5', label: '5-Year ROI', value: formatPercent(roi5) },
      ];
    },
  },
};

// Personal Loan Calculator
const personalLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'personal-loan-calculator': {
    id: 'personal-loan-calculator',
    title: 'Personal Loan Calculator',
    description: 'Calculate personal loan payments',
    icon: '💳',
    category: 'finance',
    keywords: ['personal loan', 'unsecured loan', 'consolidation'],
    inputs: [
      { id: 'amount', label: 'Loan Amount', type: 'number', defaultValue: 15000, min: 1000, step: 500, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 10, min: 1, max: 40, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 36, min: 6, max: 84, unit: 'months' },
    ],
    calculate: (values) => {
      const amount = Number(values.amount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 36;
      
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      const totalInterest = totalPayment - amount;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Boat Loan Calculator
const boatLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'boat-loan-calculator': {
    id: 'boat-loan-calculator',
    title: 'Boat Loan Calculator',
    description: 'Calculate boat financing payments',
    icon: '⛵',
    category: 'finance',
    keywords: ['boat loan', 'marine loan', 'boat financing', 'watercraft'],
    inputs: [
      { id: 'boatPrice', label: 'Boat Price', type: 'number', defaultValue: 35000, min: 5000, step: 1000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 7000, min: 0, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 7.5, min: 0.1, max: 25, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 120, min: 24, max: 240, unit: 'months' },
    ],
    calculate: (values) => {
      const price = Number(values.boatPrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 120;
      
      const amount = price - down;
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      const totalInterest = totalPayment - amount;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment + down) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
      ];
    },
  },
};

// Lease Calculator
const leaseCalculatorConfig: Record<string, CalculatorConfig> = {
  'lease-calculator': {
    id: 'lease-calculator',
    title: 'Lease Calculator',
    description: 'Calculate equipment lease payments',
    icon: '📋',
    category: 'finance',
    keywords: ['lease', 'equipment lease', 'capital lease', 'operating lease'],
    inputs: [
      { id: 'equipmentCost', label: 'Equipment Cost', type: 'number', defaultValue: 25000, min: 1000, step: 1000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 2500, min: 0, step: 500, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 8, min: 0.1, max: 25, step: 0.1, unit: '%' },
      { id: 'term', label: 'Lease Term', type: 'number', defaultValue: 60, min: 12, max: 120, unit: 'months' },
      { id: 'residual', label: 'Residual Value', type: 'number', defaultValue: 2000, min: 0, step: 500, unit: '$' },
    ],
    calculate: (values) => {
      const cost = Number(values.equipmentCost) || 0;
      const down = Number(values.downPayment) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 60;
      const residual = Number(values.residual) || 0;
      
      const principal = cost - down - residual;
      const monthlyRate = rate / 100 / 12;
      const payment = (principal / term) + (principal * monthlyRate) + (residual * monthlyRate);
      const totalLease = down + (payment * term);
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalLease', label: 'Total Lease Cost', value: formatCurrency(totalLease) },
        { id: 'totalInterest', label: 'Lease Finance Charge', value: formatCurrency(totalLease - cost + residual) },
      ];
    },
  },
};

// Refinance Calculator
const refinanceCalculatorConfig: Record<string, CalculatorConfig> = {
  'refinance-calculator': {
    id: 'refinance-calculator',
    title: 'Refinance Calculator',
    description: 'Calculate refinancing savings',
    icon: '🔄',
    category: 'finance',
    keywords: ['refinance', 'refi', 'mortgage refinance', 'rate refinance'],
    inputs: [
      { id: 'currentBalance', label: 'Current Loan Balance', type: 'number', defaultValue: 200000, min: 10000, step: 5000, unit: '$' },
      { id: 'currentRate', label: 'Current Interest Rate', type: 'number', defaultValue: 7.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'currentTerm', label: 'Remaining Term', type: 'number', defaultValue: 25, min: 1, max: 40, unit: 'years' },
      { id: 'newRate', label: 'New Interest Rate', type: 'number', defaultValue: 5.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'newTerm', label: 'New Loan Term', type: 'number', defaultValue: 30, min: 10, max: 40, unit: 'years' },
      { id: 'closingCosts', label: 'Closing Costs', type: 'number', defaultValue: 5000, min: 0, step: 500, unit: '$' },
    ],
    calculate: (values) => {
      const balance = Number(values.currentBalance) || 0;
      const currentRate = Number(values.currentRate) || 0;
      const currentYears = Number(values.currentTerm) || 0;
      const newRate = Number(values.newRate) || 0;
      const newYears = Number(values.newTerm) || 0;
      const closingCosts = Number(values.closingCosts) || 0;
      
      const currentMonthly = balance * (currentRate / 100 / 12 * Math.pow(1 + currentRate / 100 / 12, currentYears * 12)) / (Math.pow(1 + currentRate / 100 / 12, currentYears * 12) - 1);
      const newMonthly = balance * (newRate / 100 / 12 * Math.pow(1 + newRate / 100 / 12, newYears * 12)) / (Math.pow(1 + newRate / 100 / 12, newYears * 12) - 1);
      
      const monthlySavings = currentMonthly - newMonthly;
      const annualSavings = monthlySavings * 12;
      const breakEven = closingCosts / monthlySavings;
      
      return [
        { id: 'monthlySavings', label: 'Monthly Savings', value: formatCurrency(monthlySavings), primary: true },
        { id: 'annualSavings', label: 'Annual Savings', value: formatCurrency(annualSavings) },
        { id: 'breakEven', label: 'Break-Even Period', value: `${breakEven.toFixed(1)} months` },
        { id: 'newPayment', label: 'New Monthly Payment', value: formatCurrency(newMonthly) },
      ];
    },
  },
};

// Budget Calculator
const budgetCalculatorConfig: Record<string, CalculatorConfig> = {
  'budget-calculator': {
    id: 'budget-calculator',
    title: 'Budget Calculator',
    description: 'Create and manage your budget',
    icon: '📊',
    category: 'finance',
    keywords: ['budget', 'monthly budget', 'expense', 'spending plan'],
    inputs: [
      { id: 'income', label: 'Monthly Income', type: 'number', defaultValue: 5000, min: 0, step: 100, unit: '$' },
      { id: 'housing', label: 'Housing', type: 'number', defaultValue: 1500, min: 0, step: 50, unit: '$' },
      { id: 'utilities', label: 'Utilities', type: 'number', defaultValue: 200, min: 0, step: 25, unit: '$' },
      { id: 'transportation', label: 'Transportation', type: 'number', defaultValue: 400, min: 0, step: 25, unit: '$' },
      { id: 'food', label: 'Food & Groceries', type: 'number', defaultValue: 600, min: 0, step: 50, unit: '$' },
      { id: 'healthcare', label: 'Healthcare', type: 'number', defaultValue: 200, min: 0, step: 25, unit: '$' },
      { id: 'entertainment', label: 'Entertainment', type: 'number', defaultValue: 300, min: 0, step: 25, unit: '$' },
      { id: 'savings', label: 'Savings', type: 'number', defaultValue: 500, min: 0, step: 50, unit: '$' },
    ],
    calculate: (values) => {
      const income = Number(values.income) || 0;
      const housing = Number(values.housing) || 0;
      const utilities = Number(values.utilities) || 0;
      const transportation = Number(values.transportation) || 0;
      const food = Number(values.food) || 0;
      const healthcare = Number(values.healthcare) || 0;
      const entertainment = Number(values.entertainment) || 0;
      const savings = Number(values.savings) || 0;
      
      const totalExpenses = housing + utilities + transportation + food + healthcare + entertainment;
      const remaining = income - totalExpenses - savings;
      const savingsRate = income > 0 ? (savings / income) * 100 : 0;
      
      return [
        { id: 'totalExpenses', label: 'Total Expenses', value: formatCurrency(totalExpenses), primary: true },
        { id: 'remaining', label: 'Remaining', value: formatCurrency(remaining) },
        { id: 'savingsRate', label: 'Savings Rate', value: formatPercent(savingsRate) },
        { id: 'totalNeeds', label: 'Needs (50%)', value: formatCurrency(income * 0.5) },
        { id: 'totalWants', label: 'Wants (30%)', value: formatCurrency(income * 0.3) },
        { id: 'totalSavings', label: 'Savings (20%)', value: formatCurrency(income * 0.2) },
      ];
    },
  },
};

// Rental Property Calculator
const rentalPropertyCalculatorConfig: Record<string, CalculatorConfig> = {
  'rental-property-calculator': {
    id: 'rental-property-calculator',
    title: 'Rental Property Calculator',
    description: 'Analyze rental property investments',
    icon: '🏠',
    category: 'finance',
    keywords: ['rental property', 'rental income', 'landlord', 'investment property'],
    inputs: [
      { id: 'purchasePrice', label: 'Purchase Price', type: 'number', defaultValue: 250000, min: 10000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment %', type: 'number', defaultValue: 20, min: 0, max: 100, step: 5, unit: '%' },
      { id: 'rent', label: 'Monthly Rent', type: 'number', defaultValue: 2000, min: 0, step: 50, unit: '$' },
      { id: 'expenses', label: 'Monthly Expenses', type: 'number', defaultValue: 1200, min: 0, step: 50, unit: '$' },
      { id: 'rate', label: 'Mortgage Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const price = Number(values.purchasePrice) || 0;
      const downPercent = Number(values.downPayment) || 20;
      const rent = Number(values.rent) || 0;
      const expenses = Number(values.expenses) || 0;
      const rate = Number(values.rate) || 0;
      
      const downPayment = price * (downPercent / 100);
      const loan = price - downPayment;
      const monthlyRate = rate / 100 / 12;
      const mortgage = loan * (monthlyRate * Math.pow(1 + monthlyRate, 360)) / (Math.pow(1 + monthlyRate, 360) - 1);
      
      const totalExpenses = mortgage + expenses;
      const cashFlow = rent - totalExpenses;
      const annualCashFlow = cashFlow * 12;
      const cashOnCash = (annualCashFlow / downPayment) * 100;
      
      return [
        { id: 'cashFlow', label: 'Monthly Cash Flow', value: formatCurrency(cashFlow), primary: true },
        { id: 'cashOnCash', label: 'Cash-on-Cash Return', value: formatPercent(cashOnCash) },
        { id: 'mortgage', label: 'Monthly Mortgage', value: formatCurrency(mortgage) },
        { id: 'totalExpenses', label: 'Total Monthly Expenses', value: formatCurrency(totalExpenses) },
      ];
    },
  },
};

// IRR Calculator
const irrCalculatorConfig: Record<string, CalculatorConfig> = {
  'irr-calculator': {
    id: 'irr-calculator',
    title: 'IRR Calculator',
    description: 'Calculate internal rate of return',
    icon: '📈',
    category: 'finance',
    keywords: ['irr', 'internal rate of return', 'investment analysis', 'cash flow'],
    inputs: [
      { id: 'initialInvestment', label: 'Initial Investment', type: 'number', defaultValue: 10000, min: 1, step: 1000, unit: '$' },
      { id: 'cf1', label: 'Year 1 Cash Flow', type: 'number', defaultValue: 3000, step: 500, unit: '$' },
      { id: 'cf2', label: 'Year 2 Cash Flow', type: 'number', defaultValue: 3000, step: 500, unit: '$' },
      { id: 'cf3', label: 'Year 3 Cash Flow', type: 'number', defaultValue: 3000, step: 500, unit: '$' },
      { id: 'cf4', label: 'Year 4 Cash Flow', type: 'number', defaultValue: 3000, step: 500, unit: '$' },
      { id: 'finalValue', label: 'Final Value', type: 'number', defaultValue: 5000, step: 500, unit: '$' },
    ],
    calculate: (values) => {
      const initial = Number(values.initialInvestment) || 0;
      const cf1 = Number(values.cf1) || 0;
      const cf2 = Number(values.cf2) || 0;
      const cf3 = Number(values.cf3) || 0;
      const cf4 = Number(values.cf4) || 0;
      const final = Number(values.finalValue) || 0;
      
      const cashFlows = [-initial, cf1, cf2, cf3, cf4 + final];
      
      let irr = 0.1;
      for (let i = 0; i < 100; i++) {
        let npv = 0;
        for (let j = 0; j < cashFlows.length; j++) {
          npv += cashFlows[j] / Math.pow(1 + irr, j);
        }
        if (Math.abs(npv) < 0.01) break;
        irr += 0.01;
      }
      
      const totalReturn = ((cf1 + cf2 + cf3 + cf4 + final - initial) / initial) * 100;
      
      return [
        { id: 'irr', label: 'IRR', value: formatPercent(irr * 100), primary: true },
        { id: 'totalReturn', label: 'Total Return', value: formatPercent(totalReturn) },
        { id: 'npv', label: 'NPV', value: formatCurrency(0) },
      ];
    },
  },
};

// ROI Calculator
const roiCalculatorConfig: Record<string, CalculatorConfig> = {
  'roi-calculator': {
    id: 'roi-calculator',
    title: 'ROI Calculator',
    description: 'Calculate return on investment',
    icon: '💹',
    category: 'finance',
    keywords: ['roi', 'return on investment', 'profit', 'investment return'],
    inputs: [
      { id: 'initialInvestment', label: 'Initial Investment', type: 'number', defaultValue: 10000, min: 1, step: 1000, unit: '$' },
      { id: 'finalValue', label: 'Final Value', type: 'number', defaultValue: 15000, min: 1, step: 1000, unit: '$' },
      { id: 'time', label: 'Investment Period', type: 'number', defaultValue: 5, min: 1, max: 50, unit: 'years' },
    ],
    calculate: (values) => {
      const initial = Number(values.initialInvestment) || 0;
      const final = Number(values.finalValue) || 0;
      const years = Number(values.time) || 1;
      
      const profit = final - initial;
      const roi = (profit / initial) * 100;
      const annualized = (Math.pow(final / initial, 1 / years) - 1) * 100;
      
      return [
        { id: 'roi', label: 'ROI', value: formatPercent(roi), primary: true },
        { id: 'profit', label: 'Net Profit', value: formatCurrency(profit) },
        { id: 'annualized', label: 'Annualized ROI', value: formatPercent(annualized) },
      ];
    },
  },
};

// APR Calculator
const aprCalculatorConfig: Record<string, CalculatorConfig> = {
  'apr-calculator': {
    id: 'apr-calculator',
    title: 'APR Calculator',
    description: 'Calculate annual percentage rate',
    icon: '📊',
    category: 'finance',
    keywords: ['apr', 'annual percentage rate', 'loan cost', 'interest rate'],
    inputs: [
      { id: 'loanAmount', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 1000, unit: '$' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 360, min: 1, max: 600, unit: 'months' },
      { id: 'interestRate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 30, step: 0.1, unit: '%' },
      { id: 'fees', label: 'Upfront Fees', type: 'number', defaultValue: 3000, min: 0, step: 100, unit: '$' },
    ],
    calculate: (values) => {
      const amount = Number(values.loanAmount) || 0;
      const term = Number(values.term) || 360;
      const rate = Number(values.interestRate) || 0;
      const fees = Number(values.fees) || 0;
      
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      
      // Calculate APR using approximation
      const apr = rate + (fees / amount) * (12 / (term / 12));
      
      return [
        { id: 'apr', label: 'APR', value: `${apr.toFixed(2)}%`, primary: true },
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalPayment - amount) },
      ];
    },
  },
};

// FHA Loan Calculator
const fhaLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'fha-loan-calculator': {
    id: 'fha-loan-calculator',
    title: 'FHA Loan Calculator',
    description: 'Calculate FHA loan payments and requirements',
    icon: '🏦',
    category: 'finance',
    keywords: ['fha', 'fha loan', 'federal housing', 'fha mortgage'],
    inputs: [
      { id: 'homePrice', label: 'Home Price', type: 'number', defaultValue: 300000, min: 1000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 10500, min: 0, step: 500, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 15, max: 30, unit: 'years' },
      { id: 'upfrontMip', label: 'Upfront MIP %', type: 'number', defaultValue: 1.75, min: 0, max: 5, step: 0.25, unit: '%' },
    ],
    calculate: (values) => {
      const price = Number(values.homePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 30;
      const mipPercent = Number(values.upfrontMip) || 1.75;
      
      const loan = price - down;
      const upfrontMip = loan * (mipPercent / 100);
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      const payment = loan * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const monthlyMip = (loan <= 500000 ? 0.5 : 0.55) / 100;
      const totalPayment = payment + (loan * monthlyMip);
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(totalPayment), primary: true },
        { id: 'principalInterest', label: 'P&I Payment', value: formatCurrency(payment) },
        { id: 'monthlyMip', label: 'Monthly MIP', value: formatCurrency(loan * monthlyMip) },
        { id: 'upfrontMip', label: 'Upfront MIP', value: formatCurrency(upfrontMip) },
      ];
    },
  },
};

// VA Mortgage Calculator
const vaMortgageCalculatorConfig: Record<string, CalculatorConfig> = {
  'va-mortgage-calculator': {
    id: 'va-mortgage-calculator',
    title: 'VA Mortgage Calculator',
    description: 'Calculate VA loan payments',
    icon: '🇺🇸',
    category: 'finance',
    keywords: ['va', 'va loan', 'veterans', 'va mortgage'],
    inputs: [
      { id: 'homePrice', label: 'Home Price', type: 'number', defaultValue: 300000, min: 1000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 0, min: 0, step: 500, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 6.25, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 15, max: 30, unit: 'years' },
      { id: 'fundingFee', label: 'VA Funding Fee %', type: 'number', defaultValue: 2.15, min: 0, max: 5, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const price = Number(values.homePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 30;
      const feePercent = Number(values.fundingFee) || 2.15;
      
      const loan = price - down;
      const fundingFee = loan * (feePercent / 100);
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      const payment = loan * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'fundingFee', label: 'VA Funding Fee', value: formatCurrency(fundingFee) },
        { id: 'totalCost', label: 'Total with Funding Fee', value: formatCurrency(loan + fundingFee) },
      ];
    },
  },
};

// Home Equity Loan Calculator
const homeEquityLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'home-equity-loan-calculator': {
    id: 'home-equity-loan-calculator',
    title: 'Home Equity Loan Calculator',
    description: 'Calculate home equity loan payments',
    icon: '🏡',
    category: 'finance',
    keywords: ['home equity', 'hel', 'second mortgage', 'equity loan'],
    inputs: [
      { id: 'homeValue', label: 'Home Value', type: 'number', defaultValue: 400000, min: 10000, step: 5000, unit: '$' },
      { id: 'mortgageBalance', label: 'Current Mortgage Balance', type: 'number', defaultValue: 200000, min: 0, step: 5000, unit: '$' },
      { id: 'loanAmount', label: 'Home Equity Loan Amount', type: 'number', defaultValue: 50000, min: 1000, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 8, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 15, min: 5, max: 30, unit: 'years' },
    ],
    calculate: (values) => {
      const homeValue = Number(values.homeValue) || 0;
      const mortgage = Number(values.mortgageBalance) || 0;
      const loan = Number(values.loanAmount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 15;
      
      const equity = homeValue - mortgage;
      const ltv = ((mortgage + loan) / homeValue) * 100;
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      const payment = loan * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'equity', label: 'Available Equity', value: formatCurrency(equity) },
        { id: 'combinedLtv', label: 'Combined LTV', value: formatPercent(ltv) },
      ];
    },
  },
};

// HELOC Calculator
const helocCalculatorConfig: Record<string, CalculatorConfig> = {
  'heloc-calculator': {
    id: 'heloc-calculator',
    title: 'HELOC Calculator',
    description: 'Calculate home equity line of credit',
    icon: '💳',
    category: 'finance',
    keywords: ['heloc', 'line of credit', 'home equity', 'credit line'],
    inputs: [
      { id: 'homeValue', label: 'Home Value', type: 'number', defaultValue: 400000, min: 10000, step: 5000, unit: '$' },
      { id: 'mortgageBalance', label: 'Current Mortgage', type: 'number', defaultValue: 200000, min: 0, step: 5000, unit: '$' },
      { id: 'creditLimit', label: 'Credit Limit', type: 'number', defaultValue: 100000, min: 1000, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 9, min: 0.1, max: 20, step: 0.1, unit: '%' },
    ],
    calculate: (values) => {
      const homeValue = Number(values.homeValue) || 0;
      const mortgage = Number(values.mortgageBalance) || 0;
      const creditLimit = Number(values.creditLimit) || 0;
      const rate = Number(values.rate) || 0;
      
      const equity = homeValue - mortgage;
      const maxLine = equity * 0.8;
      const available = Math.max(0, Math.min(creditLimit, maxLine));
      const drawAmount = creditLimit * 0.5;
      const interestOnly = drawAmount * (rate / 100 / 12);
      
      return [
        { id: 'maxLine', label: 'Max HELOC Available', value: formatCurrency(maxLine), primary: true },
        { id: 'available', label: 'Your Credit Limit', value: formatCurrency(available) },
        { id: 'equity', label: 'Total Equity', value: formatCurrency(equity) },
        { id: 'sampleInterest', label: 'Interest (50% Used)', value: formatCurrency(interestOnly) },
      ];
    },
  },
};

// Down Payment Calculator
const downPaymentCalculatorConfig: Record<string, CalculatorConfig> = {
  'down-payment-calculator': {
    id: 'down-payment-calculator',
    title: 'Down Payment Calculator',
    description: 'Calculate down payment and loan amount',
    icon: '💰',
    category: 'finance',
    keywords: ['down payment', 'home buying', 'down payment percentage', 'closing costs'],
    inputs: [
      { id: 'homePrice', label: 'Home Price', type: 'number', defaultValue: 350000, min: 1000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 70000, min: 0, step: 1000, unit: '$' },
      { id: 'closingCosts', label: 'Closing Costs', type: 'number', defaultValue: 7000, min: 0, step: 500, unit: '$' },
    ],
    calculate: (values) => {
      const price = Number(values.homePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const closing = Number(values.closingCosts) || 0;
      
      const downPercent = (down / price) * 100;
      const loan = price - down;
      const totalCash = down + closing;
      
      return [
        { id: 'downPercent', label: 'Down Payment %', value: formatPercent(downPercent), primary: true },
        { id: 'loanAmount', label: 'Loan Amount', value: formatCurrency(loan) },
        { id: 'totalCash', label: 'Total Cash Needed', value: formatCurrency(totalCash) },
        { id: 'closingCosts', label: 'Closing Costs', value: formatCurrency(closing) },
      ];
    },
  },
};

// Rent vs Buy Calculator
const rentVsBuyCalculatorConfig: Record<string, CalculatorConfig> = {
  'rent-vs-buy-calculator': {
    id: 'rent-vs-buy-calculator',
    title: 'Rent vs. Buy Calculator',
    description: 'Compare renting vs buying costs',
    icon: '🏠',
    category: 'finance',
    keywords: ['rent vs buy', 'renting', 'home buying', 'rent vs purchase'],
    inputs: [
      { id: 'homePrice', label: 'Home Price', type: 'number', defaultValue: 350000, min: 1000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 70000, min: 0, step: 5000, unit: '$' },
      { id: 'rent', label: 'Current Rent', type: 'number', defaultValue: 2000, min: 0, step: 50, unit: '$' },
      { id: 'years', label: 'Years to Stay', type: 'number', defaultValue: 7, min: 1, max: 30, unit: 'years' },
      { id: 'appreciation', label: 'Home Appreciation', type: 'number', defaultValue: 3, min: -5, max: 15, step: 0.5, unit: '%' },
      { id: 'rentIncrease', label: 'Rent Increase', type: 'number', defaultValue: 3, min: 0, max: 15, step: 0.5, unit: '%' },
    ],
    calculate: (values) => {
      const price = Number(values.homePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rent = Number(values.rent) || 0;
      const years = Number(values.years) || 7;
      const appreciate = Number(values.appreciation) || 0;
      const rentInc = Number(values.rentIncrease) || 0;
      
      // Buy costs
      const loan = price - down;
      const homeValue = price * Math.pow(1 + appreciate / 100, years);
      const sellCosts = homeValue * 0.06;
      const equity = homeValue - loan - sellCosts - down;
      
      // Rent costs
      let totalRent = 0;
      let r = rent;
      for (let i = 0; i < years; i++) {
        totalRent += r * 12;
        r *= (1 + rentInc / 100);
      }
      
      const buyNet = equity - totalRent;
      const annualBuy = buyNet / years;
      
      return [
        { id: 'buyNet', label: 'Buy Net Gain/Loss', value: formatCurrency(buyNet), primary: true },
        { id: 'rentNet', label: 'Total Rent Paid', value: formatCurrency(totalRent) },
        { id: 'homeValue', label: 'Home Value (Future)', value: formatCurrency(homeValue) },
        { id: 'annualSavings', label: 'Annual Buy Benefit', value: formatCurrency(annualBuy) },
      ];
    },
  },
};

// Payback Period Calculator
const paybackPeriodCalculatorConfig: Record<string, CalculatorConfig> = {
  'payback-period-calculator': {
    id: 'payback-period-calculator',
    title: 'Payback Period Calculator',
    description: 'Calculate investment payback time',
    icon: '⏱️',
    category: 'finance',
    keywords: ['payback', 'break even', 'investment', 'recovery period'],
    inputs: [
      { id: 'initialCost', label: 'Initial Investment', type: 'number', defaultValue: 25000, min: 1, step: 1000, unit: '$' },
      { id: 'annualCashFlow', label: 'Annual Cash Flow', type: 'number', defaultValue: 5000, min: 1, step: 500, unit: '$' },
      { id: 'growth', label: 'Annual Growth Rate', type: 'number', defaultValue: 0, min: -20, max: 50, step: 1, unit: '%' },
    ],
    calculate: (values) => {
      const cost = Number(values.initialCost) || 0;
      const cashFlow = Number(values.annualCashFlow) || 0;
      const growth = Number(values.growth) || 0;
      
      let years = 0;
      let recovered = 0;
      let cf = cashFlow;
      
      while (recovered < cost && years < 50) {
        recovered += cf;
        cf *= (1 + growth / 100);
        years++;
      }
      
      const exactYears = years - (recovered - cost) / (cf / (1 + growth / 100));
      
      return [
        { id: 'payback', label: 'Payback Period', value: `${exactYears.toFixed(1)} years`, primary: true },
        { id: 'totalCashFlow', label: 'Total Cash Flow', value: formatCurrency(recovered) },
      ];
    },
  },
};

// Future Value Calculator
const futureValueCalculatorConfig: Record<string, CalculatorConfig> = {
  'future-value-calculator': {
    id: 'future-value-calculator',
    title: 'Future Value Calculator',
    description: 'Calculate future value of investments',
    icon: '📈',
    category: 'finance',
    keywords: ['future value', 'fv', 'investment growth', 'compound'],
    inputs: [
      { id: 'presentValue', label: 'Present Value', type: 'number', defaultValue: 10000, min: 0, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 7, min: 0, max: 30, step: 0.1, unit: '%' },
      { id: 'years', label: 'Time Period', type: 'number', defaultValue: 10, min: 1, max: 50, unit: 'years' },
      { id: 'contribution', label: 'Annual Contribution', type: 'number', defaultValue: 0, min: 0, step: 500, unit: '$' },
    ],
    calculate: (values) => {
      const pv = Number(values.presentValue) || 0;
      const rate = Number(values.rate) || 0;
      const years = Number(values.years) || 0;
      const contribution = Number(values.contribution) || 0;
      
      const r = rate / 100;
      const fvLumpSum = pv * Math.pow(1 + r, years);
      const fvContributions = contribution * ((Math.pow(1 + r, years) - 1) / r);
      const futureValue = fvLumpSum + fvContributions;
      const totalContributed = pv + (contribution * years);
      const totalInterest = futureValue - totalContributed;
      
      return [
        { id: 'futureValue', label: 'Future Value', value: formatCurrency(futureValue), primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'totalContributed', label: 'Total Contributed', value: formatCurrency(totalContributed) },
      ];
    },
  },
};

// Mortgage Calculator UK
const mortgageCalculatorUkConfig: Record<string, CalculatorConfig> = {
  'mortgage-calculator-uk': {
    id: 'mortgage-calculator-uk',
    title: 'Mortgage Calculator UK',
    description: 'Calculate UK mortgage payments',
    icon: '🇬🇧',
    category: 'finance',
    keywords: ['uk mortgage', 'uk loan', 'repayment', 'interest only'],
    inputs: [
      { id: 'loanAmount', label: 'Loan Amount', type: 'number', defaultValue: 200000, min: 5000, step: 5000, unit: '£' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Mortgage Term', type: 'number', defaultValue: 25, min: 5, max: 40, unit: 'years' },
      { id: 'type', label: 'Mortgage Type', type: 'select', defaultValue: 'repayment', options: [
        { value: 'repayment', label: 'Repayment' },
        { value: 'interest-only', label: 'Interest Only' },
      ]},
    ],
    calculate: (values) => {
      const amount = Number(values.loanAmount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 25;
      const type = values.type || 'repayment';
      
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      
      let payment: number;
      if (type === 'interest-only') {
        payment = amount * monthlyRate;
      } else {
        payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      }
      
      const totalPayment = payment * numPayments;
      const totalInterest = type === 'repayment' ? totalPayment - amount : 0;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: `£${payment.toFixed(2)}`, primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: `£${totalPayment.toFixed(2)}` },
        { id: 'totalInterest', label: 'Total Interest', value: `£${totalInterest.toFixed(2)}` },
      ];
    },
  },
};

// Canadian Mortgage Calculator
const canadianMortgageCalculatorConfig: Record<string, CalculatorConfig> = {
  'canadian-mortgage-calculator': {
    id: 'canadian-mortgage-calculator',
    title: 'Canadian Mortgage Calculator',
    description: 'Calculate Canadian mortgage payments',
    icon: '🇨🇦',
    category: 'finance',
    keywords: ['canadian mortgage', 'cmhc', 'insurable', 'mortgage canada'],
    inputs: [
      { id: 'homePrice', label: 'Home Price', type: 'number', defaultValue: 500000, min: 10000, step: 5000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 100000, min: 0, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 5.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Mortgage Term', type: 'number', defaultValue: 25, min: 5, max: 30, unit: 'years' },
    ],
    calculate: (values) => {
      const price = Number(values.homePrice) || 0;
      const down = Number(values.downPayment) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 25;
      
      const loan = price - down;
      
      // CMHC insurance if down payment < 20%
      const downPercent = (down / price) * 100;
      let cmhc = 0;
      if (downPercent < 20) {
        const rate = loan <= 500000 ? 0.004 : 0.006;
        cmhc = loan * rate;
      }
      
      const amount = loan + cmhc;
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = payment * numPayments;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: `$${payment.toFixed(2)}`, primary: true },
        { id: 'cmhc', label: 'CMHC Insurance', value: `$${cmhc.toFixed(2)}` },
        { id: 'totalPayment', label: 'Total Payment', value: `$${totalPayment.toFixed(2)}` },
        { id: 'totalInterest', label: 'Total Interest', value: `$${(totalPayment - amount).toFixed(2)}` },
      ];
    },
  },
};

// Mortgage Amortization Calculator
const mortgageAmortizationCalculatorConfig: Record<string, CalculatorConfig> = {
  'mortgage-amortization-calculator': {
    id: 'mortgage-amortization-calculator',
    title: 'Mortgage Amortization Calculator',
    description: 'Generate mortgage amortization schedule',
    icon: '📅',
    category: 'finance',
    keywords: ['amortization', 'schedule', 'mortgage schedule', 'principal interest'],
    inputs: [
      { id: 'loanAmount', label: 'Loan Amount', type: 'number', defaultValue: 250000, min: 1000, step: 5000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 6.5, min: 0.1, max: 20, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 30, min: 5, max: 40, unit: 'years' },
      { id: 'startDate', label: 'Start Date', type: 'date', defaultValue: new Date().toISOString().split('T')[0] },
    ],
    calculate: (values) => {
      const amount = Number(values.loanAmount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 30;
      
      const monthlyRate = rate / 100 / 12;
      const numPayments = term * 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = payment * numPayments;
      const totalInterest = totalPayment - amount;
      
      let year1Principal = 0;
      let year1Interest = 0;
      let balance = amount;
      for (let i = 0; i < 12; i++) {
        const interest = balance * monthlyRate;
        year1Principal += payment - interest;
        year1Interest += interest;
        balance -= (payment - interest);
      }
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'year1Principal', label: 'Principal (Year 1)', value: formatCurrency(year1Principal) },
        { id: 'year1Interest', label: 'Interest (Year 1)', value: formatCurrency(year1Interest) },
      ];
    },
  },
};

// Credit Card Calculator
const creditCardCalculatorConfig: Record<string, CalculatorConfig> = {
  'credit-card-calculator': {
    id: 'credit-card-calculator',
    title: 'Credit Card Calculator',
    description: 'Calculate credit card payments and interest',
    icon: '💳',
    category: 'finance',
    keywords: ['credit card', 'minimum payment', 'card interest', 'balance'],
    inputs: [
      { id: 'balance', label: 'Credit Card Balance', type: 'number', defaultValue: 5000, min: 100, step: 100, unit: '$' },
      { id: 'rate', label: 'Annual Interest Rate', type: 'number', defaultValue: 20, min: 0, max: 40, step: 0.1, unit: '%' },
      { id: 'payment', label: 'Monthly Payment', type: 'number', defaultValue: 150, min: 25, step: 25, unit: '$' },
    ],
    calculate: (values) => {
      const balance = Number(values.balance) || 0;
      const rate = Number(values.rate) || 0;
      const payment = Number(values.payment) || 0;
      
      const monthlyRate = rate / 100 / 12;
      const minPayment = Math.max(balance * 0.02, 25);
      
      // Calculate months to pay off at current payment
      let months = 0;
      let totalPaid = 0;
      let currentBalance = balance;
      
      while (currentBalance > 0 && months < 600) {
        const interest = currentBalance * monthlyRate;
        const principal = payment - interest;
        if (principal <= 0) break;
        currentBalance -= principal;
        totalPaid += payment;
        months++;
      }
      
      const totalInterest = totalPaid - balance;
      const years = months / 12;
      
      // Calculate minimum payment payoff
      let minMonths = 0;
      let minTotal = 0;
      let minBalance = balance;
      while (minBalance > 0 && minMonths < 600) {
        const interest = minBalance * monthlyRate;
        minBalance -= (minPayment - interest);
        minTotal += minPayment;
        minMonths++;
      }
      
      return [
        { id: 'months', label: 'Months to Payoff', value: `${months} months` },
        { id: 'years', label: 'Years to Payoff', value: `${years.toFixed(1)} years` },
        { id: 'totalPaid', label: 'Total Paid', value: formatCurrency(totalPaid), primary: true },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'minPayment', label: 'Minimum Payment', value: formatCurrency(minPayment) },
        { id: 'minMonths', label: 'Min Payment Payoff', value: `${minMonths} months` },
      ];
    },
  },
};

// Auto Loan Calculator
const autoLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'auto-loan-calculator': {
    id: 'auto-loan-calculator',
    title: 'Auto Loan Calculator',
    description: 'Calculate car loan payments',
    icon: '🚗',
    category: 'finance',
    keywords: ['auto loan', 'car loan', 'vehicle loan', 'auto financing'],
    inputs: [
      { id: 'price', label: 'Vehicle Price', type: 'number', defaultValue: 35000, min: 1000, step: 1000, unit: '$' },
      { id: 'downPayment', label: 'Down Payment', type: 'number', defaultValue: 5000, min: 0, step: 500, unit: '$' },
      { id: 'tradeIn', label: 'Trade-In Value', type: 'number', defaultValue: 0, min: 0, step: 500, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 7, min: 0.1, max: 25, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 60, min: 12, max: 96, unit: 'months' },
    ],
    calculate: (values) => {
      const price = Number(values.price) || 0;
      const down = Number(values.downPayment) || 0;
      const tradeIn = Number(values.tradeIn) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 60;
      
      const amount = price - down - tradeIn;
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      const totalInterest = totalPayment - amount;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment + down + tradeIn) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest) },
        { id: 'totalCost', label: 'Total Vehicle Cost', value: formatCurrency(price + totalInterest) },
      ];
    },
  },
};

// Student Loan Calculator
const studentLoanCalculatorConfig: Record<string, CalculatorConfig> = {
  'student-loan-calculator': {
    id: 'student-loan-calculator',
    title: 'Student Loan Calculator',
    description: 'Calculate student loan payments',
    icon: '🎓',
    category: 'finance',
    keywords: ['student loan', 'education loan', 'college loan', 'tuition'],
    inputs: [
      { id: 'amount', label: 'Loan Amount', type: 'number', defaultValue: 30000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 5.5, min: 0, max: 15, step: 0.1, unit: '%' },
      { id: 'term', label: 'Loan Term', type: 'number', defaultValue: 120, min: 60, max: 300, unit: 'months' },
      { id: 'gracePeriod', label: 'Grace Period', type: 'number', defaultValue: 6, min: 0, max: 48, unit: 'months' },
    ],
    calculate: (values) => {
      const amount = Number(values.amount) || 0;
      const rate = Number(values.rate) || 0;
      const term = Number(values.term) || 120;
      const grace = Number(values.gracePeriod) || 6;
      
      const monthlyRate = rate / 100 / 12;
      const payment = amount * (monthlyRate * Math.pow(1 + monthlyRate, term)) / (Math.pow(1 + monthlyRate, term) - 1);
      const totalPayment = payment * term;
      const totalInterest = totalPayment - amount;
      const graceInterest = amount * (rate / 100 / 12) * grace;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment + graceInterest) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(totalInterest + graceInterest) },
        { id: 'graceInterest', label: 'Grace Period Interest', value: formatCurrency(graceInterest) },
      ];
    },
  },
};

// Student Loan Repayment Calculator
const studentLoanRepaymentCalculatorConfig: Record<string, CalculatorConfig> = {
  'student-loan-repayment-calculator': {
    id: 'student-loan-repayment-calculator',
    title: 'Student Loan Repayment Calculator',
    description: 'Compare student loan repayment plans',
    icon: '📚',
    category: 'finance',
    keywords: ['repayment', 'student loan', 'pslf', 'income driven'],
    inputs: [
      { id: 'balance', label: 'Total Balance', type: 'number', defaultValue: 35000, min: 1000, step: 1000, unit: '$' },
      { id: 'rate', label: 'Interest Rate', type: 'number', defaultValue: 5.5, min: 0, max: 15, step: 0.1, unit: '%' },
      { id: 'income', label: 'Annual Income', type: 'number', defaultValue: 50000, min: 0, step: 1000, unit: '$' },
      { id: 'familySize', label: 'Family Size', type: 'number', defaultValue: 1, min: 1, max: 10 },
      { id: 'plan', label: 'Repayment Plan', type: 'select', defaultValue: 'standard', options: [
        { value: 'standard', label: 'Standard (10 years)' },
        { value: 'graduated', label: 'Graduated (10 years)' },
        { value: 'extended', label: 'Extended (25 years)' },
        { value: 'idr', label: 'Income-Driven (20 years)' },
      ]},
    ],
    calculate: (values) => {
      const balance = Number(values.balance) || 0;
      const rate = Number(values.rate) || 0;
      const income = Number(values.income) || 0;
      const familySize = Number(values.familySize) || 1;
      const plan = values.plan || 'standard';
      
      const monthlyRate = rate / 100 / 12;
      let months: number;
      let payment: number;
      
      switch (plan) {
        case 'standard':
          months = 120;
          payment = balance * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
          break;
        case 'graduated':
          months = 120;
          const startPayment = balance * 0.01;
          payment = startPayment * 2;
          break;
        case 'extended':
          months = 300;
          payment = balance * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
          break;
        case 'idr':
          months = 240;
          const discretionary = Math.max(0, income - 2250 * familySize) / 10 / 12;
          payment = Math.max(50, Math.min(discretionary, balance / months));
          break;
        default:
          months = 120;
          payment = balance * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
      }
      
      const totalPayment = payment * months;
      const totalInterest = totalPayment - balance;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatCurrency(payment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatCurrency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatCurrency(Math.max(0, totalInterest)) },
        { id: 'forgiven', label: 'Forgiven', value: plan === 'idr' ? 'Yes (after 20 years)' : 'No' },
      ];
    },
  },
};

// Health & Fitness Calculator Configs

// Pregnancy Calculator
const pregnancyCalculatorConfig: Record<string, CalculatorConfig> = {
  'pregnancy-calculator': {
    id: 'pregnancy-calculator',
    title: 'Pregnancy Calculator',
    description: 'Calculate due date and pregnancy milestones',
    icon: '🤰',
    category: 'health',
    keywords: ['pregnancy', 'due date', 'conception', 'baby', 'gestation'],
    inputs: [
      { id: 'lastPeriod', label: 'Last Period Start Date', type: 'date', defaultValue: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
      { id: 'cycleLength', label: 'Cycle Length', type: 'number', defaultValue: 28, min: 20, max: 45, unit: 'days' },
    ],
    calculate: (values) => {
      const lastPeriod = new Date(values.lastPeriod);
      const cycle = Number(values.cycleLength) || 28;
      
      const dueDate = new Date(lastPeriod);
      dueDate.setDate(dueDate.getDate() + 280);
      
      const conception = new Date(lastPeriod);
      conception.setDate(conception.getDate() + cycle - 14);
      
      const now = new Date();
      const daysPregnant = Math.floor((now.getTime() - lastPeriod.getTime()) / (1000 * 60 * 60 * 24));
      const weeks = Math.floor(daysPregnant / 7);
      const trimester = weeks < 13 ? 1 : weeks < 27 ? 2 : 3;
      
      return [
        { id: 'dueDate', label: 'Due Date', value: dueDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), primary: true },
        { id: 'conception', label: 'Conception Date', value: conception.toLocaleDateString() },
        { id: 'weeks', label: 'Current Week', value: `${weeks} weeks` },
        { id: 'trimester', label: 'Trimester', value: `${trimester}` },
      ];
    },
  },
};

// Ideal Weight Calculator
const idealWeightCalculatorConfig: Record<string, CalculatorConfig> = {
  'ideal-weight-calculator': {
    id: 'ideal-weight-calculator',
    title: 'Ideal Weight Calculator',
    description: 'Calculate your ideal body weight based on height',
    icon: '⚖️',
    category: 'health',
    keywords: ['ideal weight', 'healthy weight', 'height', 'bmi'],
    inputs: [
      { id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 100, max: 250, unit: 'cm' },
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
      { id: 'frame', label: 'Body Frame', type: 'select', defaultValue: 'medium', options: [
        { value: 'small', label: 'Small' },
        { value: 'medium', label: 'Medium' },
        { value: 'large', label: 'Large' },
      ]},
    ],
    calculate: (values) => {
      const height = Number(values.height) || 170;
      const gender = values.gender || 'male';
      const frame = values.frame || 'medium';
      
      const frameMultiplier = frame === 'small' ? 0.9 : frame === 'large' ? 1.1 : 1;
      
      let minWeight: number, maxWeight: number;
      if (gender === 'male') {
        minWeight = 50 + 0.91 * (height - 152.4) - 10;
        maxWeight = 50 + 0.91 * (height - 152.4) + 10;
      } else {
        minWeight = 45.5 + 0.86 * (height - 152.4) - 10;
        maxWeight = 45.5 + 0.86 * (height - 152.4) + 10;
      }
      
      minWeight *= frameMultiplier;
      maxWeight *= frameMultiplier;
      const ideal = (minWeight + maxWeight) / 2;
      
      return [
        { id: 'ideal', label: 'Ideal Weight', value: `${Math.round(ideal)} kg`, primary: true },
        { id: 'range', label: 'Healthy Range', value: `${Math.round(minWeight)} - ${Math.round(maxWeight)} kg` },
        { id: 'minKg', label: 'Minimum', value: `${Math.round(minWeight)} kg` },
        { id: 'maxKg', label: 'Maximum', value: `${Math.round(maxWeight)} kg` },
      ];
    },
  },
};

// Macro Calculator
const healthMacroCalculatorConfig: Record<string, CalculatorConfig> = {
  'macro-calculator': {
    id: 'macro-calculator',
    title: 'Macro Calculator',
    description: 'Calculate daily macronutrient needs',
    icon: '🥗',
    category: 'health',
    keywords: ['macros', 'protein', 'carbs', 'fat', 'macronutrients'],
    inputs: [
      { id: 'calories', label: 'Daily Calories', type: 'number', defaultValue: 2000, min: 500, max: 10000, step: 50, unit: 'kcal' },
      { id: 'goal', label: 'Goal', type: 'select', defaultValue: 'maintain', options: [
        { value: 'cut', label: 'Weight Loss' },
        { value: 'maintain', label: 'Maintain' },
        { value: 'bulk', label: 'Gain Muscle' },
      ]},
    ],
    calculate: (values) => {
      const calories = Number(values.calories) || 2000;
      const goal = values.goal || 'maintain';
      
      const ratios = goal === 'cut' ? { protein: 40, fat: 30, carbs: 30 } :
                     goal === 'bulk' ? { protein: 30, fat: 25, carbs: 45 } :
                     { protein: 30, fat: 30, carbs: 40 };
      
      const protein = (calories * ratios.protein / 100) / 4;
      const fat = (calories * ratios.fat / 100) / 9;
      const carbs = (calories * ratios.carbs / 100) / 4;
      
      return [
        { id: 'protein', label: 'Protein', value: `${Math.round(protein)}g`, primary: true },
        { id: 'carbs', label: 'Carbohydrates', value: `${Math.round(carbs)}g` },
        { id: 'fat', label: 'Fat', value: `${Math.round(fat)}g` },
        { id: 'calories', label: 'Total Calories', value: `${calories} kcal` },
      ];
    },
  },
};

// Pregnancy Weight Gain Calculator
const pregnancyWeightGainCalculatorConfig: Record<string, CalculatorConfig> = {
  'pregnancy-weight-gain-calculator': {
    id: 'pregnancy-weight-gain-calculator',
    title: 'Pregnancy Weight Gain Calculator',
    description: 'Calculate recommended pregnancy weight gain',
    icon: '👶',
    category: 'health',
    keywords: ['pregnancy weight', 'weight gain', 'pregnancy', 'prenatal'],
    inputs: [
      { id: 'preWeight', label: 'Pre-Pregnancy Weight', type: 'number', defaultValue: 60, min: 30, max: 200, unit: 'kg' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 165, min: 100, max: 220, unit: 'cm' },
      { id: 'weeks', label: 'Weeks Pregnant', type: 'number', defaultValue: 20, min: 1, max: 42, unit: 'weeks' },
      { id: 'twins', label: 'Twins?', type: 'select', defaultValue: 'no', options: [
        { value: 'no', label: 'No' },
        { value: 'yes', label: 'Yes' },
      ]},
    ],
    calculate: (values) => {
      const weight = Number(values.preWeight) || 60;
      const height = Number(values.height) || 165;
      const weeks = Number(values.weeks) || 20;
      const twins = values.twins === 'yes';
      
      const bmi = weight / Math.pow(height / 100, 2);
      
      let minGain: number, maxGain: number, recommended: number;
      if (bmi < 18.5) {
        recommended = twins ? 62 : 45;
        minGain = twins ? 44 : 28;
        maxGain = twins ? 84 : 68;
      } else if (bmi < 25) {
        recommended = twins ? 50 : 28;
        minGain = twins ? 37 : 17;
        maxGain = twins ? 65 : 44;
      } else if (bmi < 30) {
        recommended = twins ? 50 : 23;
        minGain = twins ? 31 : 14;
        maxGain = twins ? 62 : 34;
      } else {
        recommended = twins ? 42 : 18;
        minGain = twins ? 25 : 11;
        maxGain = twins ? 59 : 29;
      }
      
      const currentGain = (weeks / 40) * recommended;
      const remaining = recommended - currentGain;
      
      return [
        { id: 'recommended', label: 'Total Recommended', value: `${recommended} lbs`, primary: true },
        { id: 'currentGain', label: 'Current Gain', value: `${currentGain.toFixed(1)} lbs` },
        { id: 'remaining', label: 'Remaining', value: `${remaining.toFixed(1)} lbs` },
        { id: 'range', label: 'Healthy Range', value: `${minGain} - ${maxGain} lbs` },
      ];
    },
  },
};

// Pregnancy Conception Calculator
const pregnancyConceptionCalculatorConfig: Record<string, CalculatorConfig> = {
  'pregnancy-conception-calculator': {
    id: 'pregnancy-conception-calculator',
    title: 'Pregnancy Conception Calculator',
    description: 'Calculate conception date based on due date',
    icon: '🩺',
    category: 'health',
    keywords: ['conception', 'pregnancy', 'due date', 'fertility'],
    inputs: [
      { id: 'dueDate', label: 'Due Date', type: 'date', defaultValue: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
    ],
    calculate: (values) => {
      const dueDate = new Date(values.dueDate);
      const conception = new Date(dueDate);
      conception.setDate(conception.getDate() - 266);
      
      const windowStart = new Date(conception);
      windowStart.setDate(windowStart.getDate() - 3);
      const windowEnd = new Date(conception);
      windowEnd.setDate(windowEnd.getDate() + 3);
      
      return [
        { id: 'conception', label: 'Estimated Conception', value: conception.toLocaleDateString() },
        { id: 'window', label: 'Fertile Window', value: `${windowStart.toLocaleDateString()} - ${windowEnd.toLocaleDateString()}`, primary: true },
        { id: 'dueDate', label: 'Due Date', value: dueDate.toLocaleDateString() },
      ];
    },
  },
};

// Due Date Calculator
const dueDateCalculatorConfig: Record<string, CalculatorConfig> = {
  'due-date-calculator': {
    id: 'due-date-calculator',
    title: 'Due Date Calculator',
    description: 'Calculate your expected due date',
    icon: '📅',
    category: 'health',
    keywords: ['due date', 'pregnancy', 'edd', 'expected delivery'],
    inputs: [
      { id: 'lastPeriod', label: 'First Day of Last Period', type: 'date', defaultValue: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
      { id: 'cycle', label: 'Menstrual Cycle Length', type: 'number', defaultValue: 28, min: 21, max: 45, unit: 'days' },
    ],
    calculate: (values) => {
      const lastPeriod = new Date(values.lastPeriod);
      const cycle = Number(values.cycle) || 28;
      
      const dueDate = new Date(lastPeriod);
      dueDate.setDate(dueDate.getDate() + 280);
      
      const conception = new Date(lastPeriod);
      conception.setDate(conception.getDate() + cycle - 14);
      
      const weeksUntilDue = Math.max(0, Math.floor((dueDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 7)));
      
      return [
        { id: 'dueDate', label: 'Due Date', value: dueDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }), primary: true },
        { id: 'conception', label: 'Conception Date', value: conception.toLocaleDateString() },
        { id: 'weeks', label: 'Weeks Along', value: `${40 - weeksUntilDue} weeks` },
        { id: 'days', label: 'Days Until Due', value: `${weeksUntilDue * 7} days` },
      ];
    },
  },
};

// Pace Calculator
const paceCalculatorConfig: Record<string, CalculatorConfig> = {
  'pace-calculator': {
    id: 'pace-calculator',
    title: 'Pace Calculator',
    description: 'Calculate running pace and finish times',
    icon: '🏃',
    category: 'health',
    keywords: ['pace', 'running', 'split time', 'marathon', '5k'],
    inputs: [
      { id: 'distance', label: 'Distance', type: 'number', defaultValue: 5, min: 0.1, max: 100, step: 0.1, unit: 'km' },
      { id: 'time', label: 'Time (minutes)', type: 'number', defaultValue: 30, min: 1, max: 600, unit: 'min' },
    ],
    calculate: (values) => {
      const distance = Number(values.distance) || 5;
      const time = Number(values.time) || 30;
      
      const pacePerKm = time / distance;
      const paceMin = Math.floor(pacePerKm);
      const paceSec = Math.round((pacePerKm - paceMin) * 60);
      
      const miles = distance * 0.621371;
      const pacePerMile = time / miles;
      const mileMin = Math.floor(pacePerMile);
      const mileSec = Math.round((pacePerMile - mileMin) * 60);
      
      return [
        { id: 'paceKm', label: 'Pace per km', value: `${paceMin}:${paceSec.toString().padStart(2, '0')} /km`, primary: true },
        { id: 'paceMile', label: 'Pace per mile', value: `${mileMin}:${mileSec.toString().padStart(2, '0')} /mi` },
        { id: 'time', label: 'Total Time', value: `${Math.floor(time / 60)}h ${time % 60}m` },
      ];
    },
  },
};

// Army Body Fat Calculator
const armyBodyFatCalculatorConfig: Record<string, CalculatorConfig> = {
  'army-body-fat-calculator': {
    id: 'army-body-fat-calculator',
    title: 'Army Body Fat Calculator',
    description: 'Calculate body fat percentage using military standards',
    icon: '🎖️',
    category: 'health',
    keywords: ['army', 'body fat', 'military', 'fitness', 'afc'],
    inputs: [
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
      { id: 'age', label: 'Age', type: 'number', defaultValue: 25, min: 17, max: 65, unit: 'years' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 175, min: 100, max: 220, unit: 'cm' },
      { id: 'waist', label: 'Waist Circumference', type: 'number', defaultValue: 85, min: 40, max: 200, unit: 'cm' },
      { id: 'neck', label: 'Neck Circumference', type: 'number', defaultValue: 40, min: 20, max: 80, unit: 'cm' },
    ],
    calculate: (values) => {
      const gender = values.gender || 'male';
      const height = Number(values.height) || 175;
      const waist = Number(values.waist) || 85;
      const neck = Number(values.neck) || 40;
      
      let bodyFat: number;
      if (gender === 'male') {
        bodyFat = 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(height)) - 450;
      } else {
        bodyFat = 495 / (1.29579 - 0.35004 * Math.log10(waist + neck) + 0.22100 * Math.log10(height)) - 450;
      }
      
      const maxBf = gender === 'male' ? 26 : 32;
      const status = bodyFat <= maxBf ? 'Pass' : 'Fail';
      
      return [
        { id: 'bodyFat', label: 'Body Fat %', value: `${bodyFat.toFixed(1)}%`, primary: true },
        { id: 'status', label: 'Status', value: status },
        { id: 'maxAllowed', label: 'Max Allowed', value: `${maxBf}%` },
      ];
    },
  },
};

// Carbohydrate Calculator
const carbohydrateCalculatorConfig: Record<string, CalculatorConfig> = {
  'carbohydrate-calculator': {
    id: 'carbohydrate-calculator',
    title: 'Carbohydrate Calculator',
    description: 'Calculate daily carbohydrate needs',
    icon: '🍞',
    category: 'health',
    keywords: ['carbs', 'carbohydrates', 'nutrition', 'diet'],
    inputs: [
      { id: 'calories', label: 'Daily Calories', type: 'number', defaultValue: 2000, min: 500, max: 10000, step: 50, unit: 'kcal' },
      { id: 'activity', label: 'Activity Level', type: 'select', defaultValue: 'moderate', options: [
        { value: 'sedentary', label: 'Sedentary' },
        { value: 'light', label: 'Lightly Active' },
        { value: 'moderate', label: 'Moderately Active' },
        { value: 'heavy', label: 'Very Active' },
      ]},
    ],
    calculate: (values) => {
      const calories = Number(values.calories) || 2000;
      const activity = values.activity || 'moderate';
      
      const percentage = activity === 'sedentary' ? 45 : activity === 'light' ? 50 : activity === 'moderate' ? 55 : 65;
      const carbs = (calories * percentage / 100) / 4;
      const fiber = activity === 'heavy' ? 38 : 25;
      
      return [
        { id: 'carbs', label: 'Daily Carbs', value: `${Math.round(carbs)}g`, primary: true },
        { id: 'percentage', label: 'Percentage', value: `${percentage}%` },
        { id: 'fiber', label: 'Fiber (min)', value: `${fiber}g` },
        { id: 'calories', label: 'Calories', value: `${calories} kcal` },
      ];
    },
  },
};

// Lean Body Mass Calculator
const leanBodyMassCalculatorConfig: Record<string, CalculatorConfig> = {
  'lean-body-mass-calculator': {
    id: 'lean-body-mass-calculator',
    title: 'Lean Body Mass Calculator',
    description: 'Calculate lean body mass from body weight',
    icon: '💪',
    category: 'health',
    keywords: ['lean mass', 'lbm', 'muscle', 'body composition'],
    inputs: [
      { id: 'weight', label: 'Body Weight', type: 'number', defaultValue: 75, min: 20, max: 300, unit: 'kg' },
      { id: 'bodyFat', label: 'Body Fat %', type: 'number', defaultValue: 20, min: 3, max: 60, step: 0.5, unit: '%' },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 75;
      const bodyFat = Number(values.bodyFat) || 20;
      
      const fatMass = weight * (bodyFat / 100);
      const leanMass = weight - fatMass;
      const leanPercent = 100 - bodyFat;
      
      return [
        { id: 'leanMass', label: 'Lean Body Mass', value: `${leanMass.toFixed(1)} kg`, primary: true },
        { id: 'fatMass', label: 'Fat Mass', value: `${fatMass.toFixed(1)} kg` },
        { id: 'leanPercent', label: 'Lean Mass %', value: `${leanPercent.toFixed(1)}%` },
      ];
    },
  },
};

// Healthy Weight Calculator
const healthyWeightCalculatorConfig: Record<string, CalculatorConfig> = {
  'healthy-weight-calculator': {
    id: 'healthy-weight-calculator',
    title: 'Healthy Weight Calculator',
    description: 'Calculate healthy weight range based on BMI',
    icon: '🎯',
    category: 'health',
    keywords: ['healthy weight', 'bmi', 'ideal weight', 'range'],
    inputs: [
      { id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 100, max: 250, unit: 'cm' },
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
    ],
    calculate: (values) => {
      const height = Number(values.height) || 170;
      const gender = values.gender || 'male';
      
      const minBmi = 18.5;
      const maxBmi = 24.9;
      
      const minWeight = minBmi * Math.pow(height / 100, 2);
      const maxWeight = maxBmi * Math.pow(height / 100, 2);
      
      const bmi = gender === 'male' ? 23 : 22;
      const genderIdeal = bmi * Math.pow(height / 100, 2);
      
      return [
        { id: 'bmiRange', label: 'BMI Range', value: `${minBmi} - ${maxBmi}` },
        { id: 'weightRange', label: 'Healthy Weight', value: `${Math.round(minWeight)} - ${Math.round(maxWeight)} kg`, primary: true },
        { id: 'ideal', label: 'Ideal Weight', value: `${Math.round(genderIdeal)} kg` },
      ];
    },
  },
};

// Calories Burned Calculator
const caloriesBurnedCalculatorConfig: Record<string, CalculatorConfig> = {
  'calories-burned-calculator': {
    id: 'calories-burned-calculator',
    title: 'Calories Burned Calculator',
    description: 'Calculate calories burned during activities',
    icon: '🔥',
    category: 'health',
    keywords: ['calories burned', 'exercise', 'activity', 'workout'],
    inputs: [
      { id: 'weight', label: 'Body Weight', type: 'number', defaultValue: 70, min: 30, max: 200, unit: 'kg' },
      { id: 'activity', label: 'Activity', type: 'select', defaultValue: 'running', options: [
        { value: 'walking', label: 'Walking (moderate)' },
        { value: 'running', label: 'Running (6 mph)' },
        { value: 'cycling', label: 'Cycling (moderate)' },
        { value: 'swimming', label: 'Swimming (moderate)' },
        { value: 'weightlifting', label: 'Weight Lifting' },
        { value: 'yoga', label: 'Yoga' },
      ]},
      { id: 'duration', label: 'Duration', type: 'number', defaultValue: 60, min: 5, max: 480, unit: 'min' },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 70;
      const activity = values.activity || 'running';
      const duration = Number(values.duration) || 60;
      
      const met: Record<string, number> = {
        walking: 3.5, running: 9.8, cycling: 7.5, swimming: 6, weightlifting: 3.5, yoga: 2.5
      };
      
      const metValue = met[activity] || 5;
      const calories = metValue * weight * (duration / 60);
      
      return [
        { id: 'calories', label: 'Calories Burned', value: `${Math.round(calories)} kcal`, primary: true },
        { id: 'met', label: 'MET Value', value: metValue.toFixed(1) },
        { id: 'duration', label: 'Duration', value: `${duration} min` },
      ];
    },
  },
};

// One Rep Max Calculator
const oneRepMaxCalculatorConfig: Record<string, CalculatorConfig> = {
  'one-rep-max-calculator': {
    id: 'one-rep-max-calculator',
    title: 'One Rep Max Calculator',
    description: 'Estimate your one-rep max for lifts',
    icon: '🏋️',
    category: 'health',
    keywords: ['1rm', 'one rep max', 'strength', 'lifting', 'weight'],
    inputs: [
      { id: 'weight', label: 'Weight Lifted', type: 'number', defaultValue: 100, min: 1, max: 500, unit: 'kg' },
      { id: 'reps', label: 'Repetitions', type: 'number', defaultValue: 5, min: 1, max: 20 },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 100;
      const reps = Number(values.reps) || 5;
      
      const oneRm = weight * (1 + reps / 30);
      
      return [
        { id: 'orm', label: 'Estimated 1RM', value: `${Math.round(oneRm)} kg`, primary: true },
        { id: 'pct85', label: '85% (5 reps)', value: `${Math.round(oneRm * 0.85)} kg` },
        { id: 'pct80', label: '80% (8 reps)', value: `${Math.round(oneRm * 0.80)} kg` },
      ];
    },
  },
};

// Target Heart Rate Calculator
const targetHeartRateCalculatorConfig: Record<string, CalculatorConfig> = {
  'target-heart-rate-calculator': {
    id: 'target-heart-rate-calculator',
    title: 'Target Heart Rate Calculator',
    description: 'Calculate target heart rate zones',
    icon: '❤️',
    category: 'health',
    keywords: ['heart rate', 'target zone', 'exercise', 'workout', 'pulse'],
    inputs: [
      { id: 'age', label: 'Age', type: 'number', defaultValue: 30, min: 10, max: 100, unit: 'years' },
      { id: 'maxHr', label: 'Max Heart Rate (optional)', type: 'number', defaultValue: 0, min: 100, max: 220 },
    ],
    calculate: (values) => {
      const age = Number(values.age) || 30;
      let maxHr = Number(values.maxHr) || 0;
      if (!maxHr) maxHr = 220 - age;
      
      const restHr = 70;
      const hrr = maxHr - restHr;
      
      return [
        { id: 'maxHr', label: 'Max Heart Rate', value: `${maxHr} bpm`, primary: true },
        { id: 'fatBurn', label: 'Fat Burn (50-60%)', value: `${Math.round(restHr + hrr * 0.55)} - ${Math.round(restHr + hrr * 0.6)} bpm` },
        { id: 'cardio', label: 'Cardio (60-70%)', value: `${Math.round(restHr + hrr * 0.6)} - ${Math.round(restHr + hrr * 0.7)} bpm` },
        { id: 'peak', label: 'Peak (70-85%)', value: `${Math.round(restHr + hrr * 0.7)} - ${Math.round(restHr + hrr * 0.85)} bpm` },
      ];
    },
  },
};

// Protein Calculator
const proteinCalculatorConfig: Record<string, CalculatorConfig> = {
  'protein-calculator': {
    id: 'protein-calculator',
    title: 'Protein Calculator',
    description: 'Calculate daily protein needs',
    icon: '🥩',
    category: 'health',
    keywords: ['protein', 'amino acids', 'muscle', 'nutrition'],
    inputs: [
      { id: 'weight', label: 'Body Weight', type: 'number', defaultValue: 70, min: 20, max: 200, unit: 'kg' },
      { id: 'activity', label: 'Activity Level', type: 'select', defaultValue: 'moderate', options: [
        { value: 'sedentary', label: 'Sedentary' },
        { value: 'moderate', label: 'Moderately Active' },
        { value: 'active', label: 'Very Active' },
        { value: 'athlete', label: 'Athlete' },
      ]},
      { id: 'goal', label: 'Goal', type: 'select', defaultValue: 'maintain', options: [
        { value: 'lose', label: 'Lose Weight' },
        { value: 'maintain', label: 'Maintain' },
        { value: 'gain', label: 'Build Muscle' },
      ]},
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 70;
      const activity = values.activity || 'moderate';
      const goal = values.goal || 'maintain';
      
      const gramsPerKg = activity === 'sedentary' ? 0.8 : activity === 'moderate' ? 1.2 : activity === 'active' ? 1.6 : 2.2;
      const multiplier = goal === 'lose' ? 1.1 : goal === 'gain' ? 1.2 : 1;
      const protein = weight * gramsPerKg * multiplier;
      
      const calories = protein * 4;
      
      return [
        { id: 'protein', label: 'Daily Protein', value: `${Math.round(protein)}g`, primary: true },
        { id: 'perKg', label: 'Per kg body weight', value: `${(gramsPerKg * multiplier).toFixed(1)}g/kg` },
        { id: 'calories', label: 'Protein Calories', value: `${Math.round(calories)} kcal` },
      ];
    },
  },
};

// Fat Intake Calculator
const fatIntakeCalculatorConfig: Record<string, CalculatorConfig> = {
  'fat-intake-calculator': {
    id: 'fat-intake-calculator',
    title: 'Fat Intake Calculator',
    description: 'Calculate daily fat requirements',
    icon: '🥑',
    category: 'health',
    keywords: ['fat', 'dietary fat', 'nutrition', 'macros'],
    inputs: [
      { id: 'calories', label: 'Daily Calories', type: 'number', defaultValue: 2000, min: 500, max: 10000, step: 50, unit: 'kcal' },
    ],
    calculate: (values) => {
      const calories = Number(values.calories) || 2000;
      
      const totalFat = calories * 0.3 / 9;
      const saturated = totalFat * 0.1;
      const unsaturated = totalFat - saturated;
      
      return [
        { id: 'totalFat', label: 'Total Fat', value: `${Math.round(totalFat)}g`, primary: true },
        { id: 'saturated', label: 'Max Saturated', value: `${Math.round(saturated)}g` },
        { id: 'unsaturated', label: 'Unsaturated', value: `${Math.round(unsaturated)}g` },
        { id: 'calories', label: 'Calories', value: `${calories} kcal` },
      ];
    },
  },
};

// TDEE Calculator (already in config, but adding more detailed version)
const tdeeCalculatorDetailedConfig: Record<string, CalculatorConfig> = {
  'tdee-calculator': {
    id: 'tdee-calculator',
    title: 'TDEE Calculator',
    description: 'Calculate total daily energy expenditure',
    icon: '⚡',
    category: 'health',
    keywords: ['tdee', 'bmr', 'metabolism', 'calories', 'maintenance'],
    inputs: [
      { id: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 20, max: 200, unit: 'kg' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 100, max: 220, unit: 'cm' },
      { id: 'age', label: 'Age', type: 'number', defaultValue: 30, min: 10, max: 100, unit: 'years' },
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
      { id: 'activity', label: 'Activity Level', type: 'select', defaultValue: '1.375', options: [
        { value: '1.2', label: 'Sedentary' },
        { value: '1.375', label: 'Lightly Active' },
        { value: '1.55', label: 'Moderately Active' },
        { value: '1.725', label: 'Very Active' },
        { value: '1.9', label: 'Extra Active' },
      ]},
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 70;
      const height = Number(values.height) || 170;
      const age = Number(values.age) || 30;
      const gender = values.gender || 'male';
      const activity = Number(values.activity) || 1.375;
      
      let bmr: number;
      if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
      } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
      }
      
      const tdee = bmr * activity;
      
      return [
        { id: 'bmr', label: 'BMR', value: `${Math.round(bmr)} kcal`, primary: true },
        { id: 'tdee', label: 'TDEE', value: `${Math.round(tdee)} kcal` },
        { id: 'weightLoss', label: 'Weight Loss (-500)', value: `${Math.round(tdee - 500)} kcal` },
        { id: 'weightGain', label: 'Weight Gain (+500)', value: `${Math.round(tdee + 500)} kcal` },
      ];
    },
  },
};

// Ovulation Calculator
const ovulationCalculatorConfig: Record<string, CalculatorConfig> = {
  'ovulation-calculator': {
    id: 'ovulation-calculator',
    title: 'Ovulation Calculator',
    description: 'Calculate ovulation and fertile window',
    icon: '🥚',
    category: 'health',
    keywords: ['ovulation', 'fertility', 'conception', 'cycle'],
    inputs: [
      { id: 'lastPeriod', label: 'First Day of Last Period', type: 'date', defaultValue: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
      { id: 'cycleLength', label: 'Cycle Length', type: 'number', defaultValue: 28, min: 20, max: 45, unit: 'days' },
    ],
    calculate: (values) => {
      const lastPeriod = new Date(values.lastPeriod);
      const cycle = Number(values.cycleLength) || 28;
      
      const ovulation = new Date(lastPeriod);
      ovulation.setDate(ovulation.getDate() + cycle - 14);
      
      const fertileStart = new Date(ovulation);
      fertileStart.setDate(fertileStart.getDate() - 5);
      const fertileEnd = new Date(ovulation);
      fertileEnd.setDate(fertileEnd.getDate() + 1);
      
      return [
        { id: 'ovulation', label: 'Ovulation Date', value: ovulation.toLocaleDateString(), primary: true },
        { id: 'fertile', label: 'Fertile Window', value: `${fertileStart.toLocaleDateString()} - ${fertileEnd.toLocaleDateString()}` },
        { id: 'nextPeriod', label: 'Next Period', value: new Date(lastPeriod.getTime() + cycle * 24 * 60 * 60 * 1000).toLocaleDateString() },
      ];
    },
  },
};

// Conception Calculator
const conceptionCalculatorConfig: Record<string, CalculatorConfig> = {
  'conception-calculator': {
    id: 'conception-calculator',
    title: 'Conception Calculator',
    description: 'Calculate conception date from due date',
    icon: '🧬',
    category: 'health',
    keywords: ['conception', 'pregnancy', 'due date', 'baby'],
    inputs: [
      { id: 'dueDate', label: 'Due Date', type: 'date', defaultValue: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
    ],
    calculate: (values) => {
      const dueDate = new Date(values.dueDate);
      const conception = new Date(dueDate);
      conception.setDate(conception.getDate() - 266);
      
      const windowStart = new Date(conception);
      windowStart.setDate(windowStart.getDate() - 2);
      const windowEnd = new Date(conception);
      windowEnd.setDate(windowEnd.getDate() + 2);
      
      return [
        { id: 'conception', label: 'Conception Date', value: conception.toLocaleDateString(), primary: true },
        { id: 'window', label: 'Conception Window', value: `${windowStart.toLocaleDateString()} - ${windowEnd.toLocaleDateString()}` },
      ];
    },
  },
};

// Period Calculator
const periodCalculatorConfig: Record<string, CalculatorConfig> = {
  'period-calculator': {
    id: 'period-calculator',
    title: 'Period Calculator',
    description: 'Predict next period dates',
    icon: '📆',
    category: 'health',
    keywords: ['period', 'menstruation', 'cycle', 'period tracker'],
    inputs: [
      { id: 'lastPeriod', label: 'First Day of Last Period', type: 'date', defaultValue: new Date(Date.now() - 28 * 24 * 60 * 60 * 1000).toISOString().split('T')[0] },
      { id: 'cycleLength', label: 'Cycle Length', type: 'number', defaultValue: 28, min: 20, max: 45, unit: 'days' },
      { id: 'periodLength', label: 'Period Length', type: 'number', defaultValue: 5, min: 2, max: 10, unit: 'days' },
    ],
    calculate: (values) => {
      const lastPeriod = new Date(values.lastPeriod);
      const cycle = Number(values.cycleLength) || 28;
      const periodLength = Number(values.periodLength) || 5;
      
      const nextPeriod = new Date(lastPeriod);
      nextPeriod.setDate(nextPeriod.getDate() + cycle);
      
      const nextEnd = new Date(nextPeriod);
      nextEnd.setDate(nextEnd.getDate() + periodLength);
      
      const following = new Date(nextPeriod);
      following.setDate(following.getDate() + cycle);
      
      return [
        { id: 'nextPeriod', label: 'Next Period', value: nextPeriod.toLocaleDateString(), primary: true },
        { id: 'endDate', label: 'Period Ends', value: nextEnd.toLocaleDateString() },
        { id: 'following', label: 'Following Period', value: following.toLocaleDateString() },
      ];
    },
  },
};

// GFR Calculator
const gfrCalculatorConfig: Record<string, CalculatorConfig> = {
  'gfr-calculator': {
    id: 'gfr-calculator',
    title: 'GFR Calculator',
    description: 'Calculate estimated glomerular filtration rate',
    icon: '🩸',
    category: 'health',
    keywords: ['gfr', 'kidney', 'kidney function', 'egfr'],
    inputs: [
      { id: 'age', label: 'Age', type: 'number', defaultValue: 40, min: 18, max: 100, unit: 'years' },
      { id: 'creatinine', label: 'Serum Creatinine', type: 'number', defaultValue: 1.0, min: 0.2, max: 15, step: 0.1, unit: 'mg/dL' },
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
    ],
    calculate: (values) => {
      const age = Number(values.age) || 40;
      const creatinine = Number(values.creatinine) || 1.0;
      const gender = values.gender || 'male';
      
      let gfr: number;
      if (gender === 'male') {
        gfr = 175 * Math.pow(creatinine, -1.154) * Math.pow(age, -0.203);
      } else {
        gfr = 175 * Math.pow(creatinine, -1.154) * Math.pow(age, -0.203) * 0.742;
      }
      
      const stage = gfr >= 90 ? 'Normal' : gfr >= 60 ? 'CKD Stage 2' : gfr >= 30 ? 'CKD Stage 3' : gfr >= 15 ? 'CKD Stage 4' : 'CKD Stage 5';
      
      return [
        { id: 'gfr', label: 'eGFR', value: `${Math.round(gfr)} mL/min/1.73m²`, primary: true },
        { id: 'stage', label: 'Kidney Stage', value: stage },
        { id: 'creatinine', label: 'Creatinine', value: `${creatinine} mg/dL` },
      ];
    },
  },
};

// Body Type Calculator
const bodyTypeCalculatorConfig: Record<string, CalculatorConfig> = {
  'body-type-calculator': {
    id: 'body-type-calculator',
    title: 'Body Type Calculator',
    description: 'Determine your body type based on measurements',
    icon: '👤',
    category: 'health',
    keywords: ['body type', 'somatotype', 'ectomorph', 'mesomorph', 'endomorph'],
    inputs: [
      { id: 'shoulder', label: 'Shoulder Width', type: 'number', defaultValue: 45, min: 30, max: 70, unit: 'cm' },
      { id: 'chest', label: 'Chest', type: 'number', defaultValue: 100, min: 60, max: 180, unit: 'cm' },
      { id: 'waist', label: 'Waist', type: 'number', defaultValue: 80, min: 50, max: 150, unit: 'cm' },
      { id: 'hips', label: 'Hips', type: 'number', defaultValue: 95, min: 60, max: 150, unit: 'cm' },
    ],
    calculate: (values) => {
      const shoulder = Number(values.shoulder) || 45;
      const chest = Number(values.chest) || 100;
      const waist = Number(values.waist) || 80;
      const hips = Number(values.hips) || 95;
      
      const chestToWaist = chest - waist;
      const shoulderToHip = shoulder - hips;
      
      let bodyType: string;
      let description: string;
      
      if (chestToWaist > 20 && shoulderToHip > 5) {
        bodyType = 'Mesomorph';
        description = 'Athletic, muscular build with broad shoulders';
      } else if (chestToWaist < 10 && shoulderToHip <= 0) {
        bodyType = 'Ectomorph';
        description = 'Lean, slim build with narrow shoulders';
      } else if (waist > chest * 0.85 && waist > hips * 0.9) {
        bodyType = 'Endomorph';
        description = 'Rounder build with tendency to store fat';
      } else {
        bodyType = 'Mixed';
        description = 'Combination of body types';
      }
      
      return [
        { id: 'bodyType', label: 'Body Type', value: bodyType, primary: true },
        { id: 'description', label: 'Characteristics', value: description },
      ];
    },
  },
};

// Body Surface Area Calculator
const bodySurfaceAreaCalculatorConfig: Record<string, CalculatorConfig> = {
  'body-surface-area-calculator': {
    id: 'body-surface-area-calculator',
    title: 'Body Surface Area Calculator',
    description: 'Calculate body surface area (BSA)',
    icon: '📐',
    category: 'health',
    keywords: ['bsa', 'body surface area', 'medication dosing', 'medical'],
    inputs: [
      { id: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 10, max: 200, unit: 'kg' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 50, max: 220, unit: 'cm' },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 70;
      const height = Number(values.height) || 170;
      
      const bsa = 0.007184 * Math.pow(weight, 0.425) * Math.pow(height, 0.725);
      
      const dosing = {
        low: bsa * 0.9,
        standard: bsa,
        high: bsa * 1.1
      };
      
      return [
        { id: 'bsa', label: 'BSA', value: `${bsa.toFixed(2)} m²`, primary: true },
        { id: 'dosingLow', label: 'Low Dose', value: `${dosing.low.toFixed(2)} m²` },
        { id: 'dosingHigh', label: 'High Dose', value: `${dosing.high.toFixed(2)} m²` },
      ];
    },
  },
};

// BAC Calculator
const bacCalculatorConfig: Record<string, CalculatorConfig> = {
  'bac-calculator': {
    id: 'bac-calculator',
    title: 'BAC Calculator',
    description: 'Estimate blood alcohol concentration',
    icon: '🍺',
    category: 'health',
    keywords: ['bac', 'alcohol', 'blood alcohol', 'drunk', 'dui'],
    inputs: [
      { id: 'drinks', label: 'Number of Drinks', type: 'number', defaultValue: 3, min: 1, max: 20 },
      { id: 'weight', label: 'Body Weight', type: 'number', defaultValue: 70, min: 40, max: 200, unit: 'kg' },
      { id: 'gender', label: 'Gender', type: 'select', defaultValue: 'male', options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]},
      { id: 'hours', label: 'Hours Since Drinking', type: 'number', defaultValue: 2, min: 0, max: 24, unit: 'hours' },
    ],
    calculate: (values) => {
      const drinks = Number(values.drinks) || 3;
      const weight = Number(values.weight) || 70;
      const gender = values.gender || 'male';
      const hours = Number(values.hours) || 2;
      
      const alcoholGrams = drinks * 14;
      const r = gender === 'male' ? 0.68 : 0.55;
      const bodyWater = weight * 1000 * r;
      const bac = (alcoholGrams / bodyWater) * 100 - (hours * 0.015);
      
      const safe = bac <= 0.05;
      
      return [
        { id: 'bac', label: 'Estimated BAC', value: `${Math.max(0, bac).toFixed(3)}%`, primary: true },
        { id: 'status', label: safe ? 'May be safe to drive' : 'Do NOT drive', value: safe ? '✅' : '❌' },
        { id: 'legal', label: 'Legal Limit', value: bac > 0.08 ? 'Over limit' : 'Under limit' },
      ];
    },
  },
};

// Anorexic BMI Calculator
const anorexicBMICalculatorConfig: Record<string, CalculatorConfig> = {
  'anorexic-bmi-calculator': {
    id: 'anorexic-bmi-calculator',
    title: 'Anorexic BMI Calculator',
    description: 'Calculate BMI with anorexia severity assessment',
    icon: '⚠️',
    category: 'health',
    keywords: ['anorexia', 'bmi', 'eating disorder', 'underweight'],
    inputs: [
      { id: 'weight', label: 'Weight', type: 'number', defaultValue: 40, min: 20, max: 150, unit: 'kg' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 165, min: 100, max: 220, unit: 'cm' },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 40;
      const height = Number(values.height) || 165;
      
      const bmi = weight / Math.pow(height / 100, 2);
      
      let severity: string;
      let recommendation: string;
      if (bmi < 15) {
        severity = 'Severe';
        recommendation = 'Seek immediate medical help';
      } else if (bmi < 17.5) {
        severity = 'Moderate';
        recommendation = 'Consult healthcare provider';
      } else if (bmi < 18.5) {
        severity = 'Mild';
        recommendation = 'Monitor and maintain nutrition';
      } else {
        severity = 'Normal';
        recommendation = 'Maintain healthy lifestyle';
      }
      
      return [
        { id: 'bmi', label: 'BMI', value: bmi.toFixed(1), primary: true },
        { id: 'severity', label: 'Severity', value: severity },
        { id: 'recommendation', label: 'Recommendation', value: recommendation },
      ];
    },
  },
};

// Weight Watcher Points Calculator
const weightWatcherPointsCalculatorConfig: Record<string, CalculatorConfig> = {
  'weight-watcher-points-calculator': {
    id: 'weight-watcher-points-calculator',
    title: 'Weight Watcher Points Calculator',
    description: 'Calculate WW points for food',
    icon: '📊',
    category: 'health',
    keywords: ['weight watchers', 'points', 'ww', 'diet', 'calories'],
    inputs: [
      { id: 'calories', label: 'Calories', type: 'number', defaultValue: 200, min: 0, max: 2000, step: 10, unit: 'kcal' },
      { id: 'protein', label: 'Protein', type: 'number', defaultValue: 10, min: 0, max: 100, step: 1, unit: 'g' },
      { id: 'fat', label: 'Fat', type: 'number', defaultValue: 8, min: 0, max: 100, step: 1, unit: 'g' },
      { id: 'carbs', label: 'Carbohydrates', type: 'number', defaultValue: 20, min: 0, max: 200, step: 1, unit: 'g' },
    ],
    calculate: (values) => {
      const calories = Number(values.calories) || 200;
      const protein = Number(values.protein) || 10;
      const fat = Number(values.fat) || 8;
      const carbs = Number(values.carbs) || 20;
      
      const points = Math.max(0, Math.round((calories / 50) + (protein / 2) - (fat / 5) - (carbs / 10)));
      
      const dailyPoints = 23;
      const remaining = dailyPoints - points;
      
      return [
        { id: 'points', label: 'Points', value: points.toString(), primary: true },
        { id: 'remaining', label: 'Daily Remaining', value: `${remaining}` },
        { id: 'calories', label: 'Calories', value: calories.toString() },
      ];
    },
  },
};

// Overweight Calculator
const overweightCalculatorConfig: Record<string, CalculatorConfig> = {
  'overweight-calculator': {
    id: 'overweight-calculator',
    title: 'Overweight Calculator',
    description: 'Determine if you are overweight',
    icon: '⚖️',
    category: 'health',
    keywords: ['overweight', 'obesity', 'bmi', 'weight'],
    inputs: [
      { id: 'weight', label: 'Weight', type: 'number', defaultValue: 80, min: 20, max: 200, unit: 'kg' },
      { id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 100, max: 220, unit: 'cm' },
    ],
    calculate: (values) => {
      const weight = Number(values.weight) || 80;
      const height = Number(values.height) || 170;
      
      const bmi = weight / Math.pow(height / 100, 2);
      
      let status: string;
      let risk: string;
      if (bmi < 18.5) {
        status = 'Underweight';
        risk = 'Nutritional deficiency';
      } else if (bmi < 25) {
        status = 'Normal';
        risk = 'Low';
      } else if (bmi < 30) {
        status = 'Overweight';
        risk = 'Moderate';
      } else {
        status = 'Obese';
        risk = 'High';
      }
      
      const ideal = 24.9 * Math.pow(height / 100, 2);
      const excess = weight - ideal;
      
      return [
        { id: 'bmi', label: 'BMI', value: bmi.toFixed(1), primary: true },
        { id: 'status', label: 'Status', value: status },
        { id: 'risk', label: 'Health Risk', value: risk },
        { id: 'excess', label: 'Excess Weight', value: `${Math.round(excess)} kg` },
      ];
    },
  },
};

const fractionCalc: Record<string, CalculatorConfig> = {
  'fraction-calculator': {
    id: 'fraction-calculator',
    title: 'Fraction Calculator',
    description: 'Perform calculations with fractions',
    icon: '½',
    category: 'math',
    keywords: ['fraction', 'numerator', 'denominator'],
    inputs: [
      { id: 'num1', label: 'Numerator 1', type: 'number', defaultValue: 1 },
      { id: 'den1', label: 'Denominator 1', type: 'number', defaultValue: 2, min: 1 },
      { id: 'operation', label: 'Operation', type: 'select', defaultValue: '+', options: [
        { value: '+', label: 'Add (+)' },
        { value: '-', label: 'Subtract (-)' },
        { value: '*', label: 'Multiply (×)' },
        { value: '/', label: 'Divide (÷)' },
      ]},
      { id: 'num2', label: 'Numerator 2', type: 'number', defaultValue: 1 },
      { id: 'den2', label: 'Denominator 2', type: 'number', defaultValue: 4, min: 1 },
    ],
    calculate: (values) => {
      const num1 = Number(values.num1) || 0;
      const den1 = Number(values.den1) || 1;
      const op = values.operation || '+';
      const num2 = Number(values.num2) || 0;
      const den2 = Number(values.den2) || 1;
      
      let resultNum: number, resultDen: number;
      switch (op) {
        case '+': resultNum = num1 * den2 + num2 * den1; resultDen = den1 * den2; break;
        case '-': resultNum = num1 * den2 - num2 * den1; resultDen = den1 * den2; break;
        case '*': resultNum = num1 * num2; resultDen = den1 * den2; break;
        case '/': resultNum = num1 * den2; resultDen = den1 * num2; break;
        default: resultNum = 0; resultDen = 1;
      }
      
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      const divisor = gcd(Math.abs(resultNum), Math.abs(resultDen));
      resultNum /= divisor;
      resultDen /= divisor;
      
      return [
        { id: 'result', label: 'Result', value: `${resultNum}/${resultDen}`, primary: true },
        { id: 'decimal', label: 'Decimal', value: (resultNum / resultDen).toFixed(4) },
      ];
    },
  },
};

const averageCalculatorConfig: Record<string, CalculatorConfig> = {
  'average-calculator': {
    id: 'average-calculator',
    title: 'Average Calculator',
    description: 'Calculate mean, median, and mode',
    icon: '📊',
    category: 'math',
    keywords: ['average', 'mean', 'median', 'mode'],
    inputs: [
      { id: 'numbers', label: 'Enter numbers (comma separated)', type: 'text', defaultValue: '10,20,30,40,50' },
    ],
    calculate: (values) => {
      const nums = (values.numbers as string || '').split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
      if (nums.length === 0) return [{ id: 'error', label: 'Error', value: 'Enter valid numbers' }];
      const mean = nums.reduce((a, b) => a + b, 0) / nums.length;
      const sorted = [...nums].sort((a, b) => a - b);
      const mid = Math.floor(sorted.length / 2);
      const median = sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
      return [
        { id: 'mean', label: 'Mean', value: mean.toFixed(2), primary: true },
        { id: 'median', label: 'Median', value: median.toFixed(2) },
      ];
    },
  },
};

const ratioCalcConfig: Record<string, CalculatorConfig> = {
  'ratio-calculator': {
    id: 'ratio-calculator',
    title: 'Ratio Calculator',
    description: 'Calculate and simplify ratios',
    icon: '🔢',
    category: 'math',
    keywords: ['ratio', 'proportion'],
    inputs: [
      { id: 'a', label: 'First Number', type: 'number', defaultValue: 4, min: 1 },
      { id: 'b', label: 'Second Number', type: 'number', defaultValue: 8, min: 1 },
    ],
    calculate: (values) => {
      const a = Number(values.a) || 1;
      const b = Number(values.b) || 1;
      const gcd = (x: number, y: number): number => y === 0 ? x : gcd(y, x % y);
      const d = gcd(a, b);
      return [
        { id: 'ratio', label: 'Ratio', value: `${a/d}:${b/d}`, primary: true },
        { id: 'decimal', label: 'Decimal', value: (a / b).toFixed(4) },
      ];
    },
  },
};

const triangleCalcConfig: Record<string, CalculatorConfig> = {
  'triangle-calculator': {
    id: 'triangle-calculator',
    title: 'Triangle Calculator',
    description: 'Calculate triangle properties',
    icon: '△',
    category: 'math',
    keywords: ['triangle', 'area', 'perimeter'],
    inputs: [
      { id: 'sideA', label: 'Side A', type: 'number', defaultValue: 5, min: 0.1 },
      { id: 'sideB', label: 'Side B', type: 'number', defaultValue: 5, min: 0.1 },
      { id: 'sideC', label: 'Side C', type: 'number', defaultValue: 5, min: 0.1 },
    ],
    calculate: (values) => {
      const a = Number(values.sideA) || 0;
      const b = Number(values.sideB) || 0;
      const c = Number(values.sideC) || 0;
      const p = a + b + c;
      const s = p / 2;
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      const valid = a + b > c && a + c > b && b + c > a;
      return valid ? [
        { id: 'perimeter', label: 'Perimeter', value: p.toFixed(2), primary: true },
        { id: 'area', label: 'Area', value: area.toFixed(2) },
      ] : [{ id: 'error', label: 'Invalid', value: 'Cannot form triangle' }];
    },
  },
};

const volumeCalcConfig: Record<string, CalculatorConfig> = {
  'volume-calculator': {
    id: 'volume-calculator',
    title: 'Volume Calculator',
    description: 'Calculate volume of shapes',
    icon: '📦',
    category: 'math',
    keywords: ['volume', 'cube', 'sphere'],
    inputs: [
      { id: 'shape', label: 'Shape', type: 'select', defaultValue: 'cube', options: [
        { value: 'cube', label: 'Cube' },
        { value: 'sphere', label: 'Sphere' },
      ]},
      { id: 'dim1', label: 'Side/Radius', type: 'number', defaultValue: 5, min: 0.1 },
      { id: 'dim2', label: 'Height', type: 'number', defaultValue: 5, min: 0.1 },
    ],
    calculate: (values) => {
      const shape = values.shape || 'cube';
      const d1 = Number(values.dim1) || 0;
      const d2 = Number(values.dim2) || 0;
      void d2;
      let vol = 0;
      if (shape === 'cube') vol = d1 * d1 * d1;
      else if (shape === 'sphere') vol = (4/3) * Math.PI * d1 * d1 * d1;
      return [{ id: 'volume', label: 'Volume', value: vol.toFixed(2), primary: true }];
    },
  },
};

const slopeCalcConfig: Record<string, CalculatorConfig> = {
  'slope-calculator': {
    id: 'slope-calculator',
    title: 'Slope Calculator',
    description: 'Calculate slope between two points',
    icon: '📐',
    category: 'math',
    keywords: ['slope', 'gradient'],
    inputs: [
      { id: 'x1', label: 'X1', type: 'number', defaultValue: 1 },
      { id: 'y1', label: 'Y1', type: 'number', defaultValue: 2 },
      { id: 'x2', label: 'X2', type: 'number', defaultValue: 5 },
      { id: 'y2', label: 'Y2', type: 'number', defaultValue: 8 },
    ],
    calculate: (values) => {
      const x1 = Number(values.x1) || 0;
      const y1 = Number(values.y1) || 0;
      const x2 = Number(values.x2) || 0;
      const y2 = Number(values.y2) || 0;
      if (x2 === x1) return [{ id: 'error', label: 'Error', value: 'Vertical line' }];
      const slope = (y2 - y1) / (x2 - x1);
      return [{ id: 'slope', label: 'Slope', value: slope.toFixed(4), primary: true }];
    },
  },
};

const probCalcConfig: Record<string, CalculatorConfig> = {
  'probability-calculator': {
    id: 'probability-calculator',
    title: 'Probability Calculator',
    description: 'Calculate probability',
    icon: '🎯',
    category: 'math',
    keywords: ['probability', 'chance'],
    inputs: [
      { id: 'favorable', label: 'Favorable', type: 'number', defaultValue: 1 },
      { id: 'total', label: 'Total', type: 'number', defaultValue: 6 },
    ],
    calculate: (values) => {
      const f = Number(values.favorable) || 0;
      const t = Number(values.total) || 1;
      if (t === 0) return [{ id: 'error', label: 'Error', value: 'Total cannot be zero' }];
      return [
        { id: 'prob', label: 'Probability', value: (f / t).toFixed(4), primary: true },
        { id: 'percent', label: 'Percentage', value: `${((f / t) * 100).toFixed(2)}%` },
      ];
    },
  },
};

const distanceCalcConfig: Record<string, CalculatorConfig> = {
  'distance-calculator': {
    id: 'distance-calculator',
    title: 'Distance Calculator',
    description: 'Calculate distance',
    icon: '📏',
    category: 'math',
    keywords: ['distance'],
    inputs: [
      { id: 'x1', label: 'X1', type: 'number', defaultValue: 0 },
      { id: 'y1', label: 'Y1', type: 'number', defaultValue: 0 },
      { id: 'x2', label: 'X2', type: 'number', defaultValue: 3 },
      { id: 'y2', label: 'Y2', type: 'number', defaultValue: 4 },
    ],
    calculate: (values) => {
      const d = Math.sqrt(Math.pow(Number(values.x2) - Number(values.x1), 2) + Math.pow(Number(values.y2) - Number(values.y1), 2));
      return [{ id: 'distance', label: 'Distance', value: d.toFixed(4), primary: true }];
    },
  },
};

const circleCalcConfig: Record<string, CalculatorConfig> = {
  'circle-calculator': {
    id: 'circle-calculator',
    title: 'Circle Calculator',
    description: 'Calculate circle properties',
    icon: '⭕',
    category: 'math',
    keywords: ['circle', 'area'],
    inputs: [{ id: 'radius', label: 'Radius', type: 'number', defaultValue: 5, min: 0.1 }],
    calculate: (values) => {
      const r = Number(values.radius) || 0;
      const area = Math.PI * r * r;
      const circ = 2 * Math.PI * r;
      return [
        { id: 'area', label: 'Area', value: area.toFixed(2), primary: true },
        { id: 'circ', label: 'Circumference', value: circ.toFixed(2) },
      ];
    },
  },
};

const pythagCalcConfig: Record<string, CalculatorConfig> = {
  'pythagorean-calculator': {
    id: 'pythagorean-calculator',
    title: 'Pythagorean Calculator',
    description: 'Calculate hypotenuse',
    icon: '📐',
    category: 'math',
    keywords: ['pythagorean'],
    inputs: [
      { id: 'a', label: 'Side A', type: 'number', defaultValue: 3 },
      { id: 'b', label: 'Side B', type: 'number', defaultValue: 4 },
    ],
    calculate: (values) => {
      const c = Math.sqrt(Math.pow(Number(values.a), 2) + Math.pow(Number(values.b), 2));
      return [{ id: 'c', label: 'Hypotenuse', value: c.toFixed(4), primary: true }];
    },
  },
};

const lcmCalcConfig: Record<string, CalculatorConfig> = {
  'lcm-calculator': {
    id: 'lcm-calculator',
    title: 'LCM Calculator',
    description: 'Calculate LCM',
    icon: '🔢',
    category: 'math',
    keywords: ['lcm'],
    inputs: [{ id: 'numbers', label: 'Numbers', type: 'text', defaultValue: '12,18' }],
    calculate: (values) => {
      const nums = (values.numbers as string || '').split(',').map(n => parseInt(n.trim(), 10)).filter(n => n > 0);
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      const lcm = (a: number, b: number): number => (a * b) / gcd(a, b);
      let r = nums[0] || 1;
      for (let i = 1; i < nums.length; i++) r = lcm(r, nums[i]);
      return [{ id: 'lcm', label: 'LCM', value: r.toString(), primary: true }];
    },
  },
};

const gcfCalcConfig: Record<string, CalculatorConfig> = {
  'gcf-calculator': {
    id: 'gcf-calculator',
    title: 'GCF Calculator',
    description: 'Calculate GCF',
    icon: '🔢',
    category: 'math',
    keywords: ['gcf', 'gcd'],
    inputs: [{ id: 'numbers', label: 'Numbers', type: 'text', defaultValue: '24,36' }],
    calculate: (values) => {
      const nums = (values.numbers as string || '').split(',').map(n => parseInt(n.trim(), 10)).filter(n => n > 0);
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      let r = nums[0] || 1;
      for (let i = 1; i < nums.length; i++) r = gcd(r, nums[i]);
      return [{ id: 'gcf', label: 'GCF', value: r.toString(), primary: true }];
    },
  },
};

const factorCalcConfig: Record<string, CalculatorConfig> = {
  'factor-calculator': {
    id: 'factor-calculator',
    title: 'Factor Calculator',
    description: 'Find factors',
    icon: '🔢',
    category: 'math',
    keywords: ['factor'],
    inputs: [{ id: 'number', label: 'Number', type: 'number', defaultValue: 12 }],
    calculate: (values) => {
      const n = Number(values.number) || 1;
      const f: number[] = [];
      for (let i = 1; i <= Math.sqrt(n); i++) {
        if (n % i === 0) { f.push(i); if (i !== n / i) f.push(n / i); }
      }
      return [{ id: 'factors', label: 'Factors', value: f.sort((a,b) => a-b).join(', '), primary: true }];
    },
  },
};

const stdDevCalcConfig: Record<string, CalculatorConfig> = {
  'standard-deviation-calculator': {
    id: 'standard-deviation-calculator',
    title: 'Standard Deviation Calculator',
    description: 'Calculate std dev',
    icon: '📊',
    category: 'math',
    keywords: ['std dev', 'variance'],
    inputs: [{ id: 'values', label: 'Values', type: 'text', defaultValue: '10,20,30,40,50' }],
    calculate: (values) => {
      const nums = (values.values as string || '').split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
      if (nums.length < 2) return [{ id: 'error', label: 'Error', value: 'Need 2+ values' }];
      const mean = nums.reduce((a,b) => a+b, 0) / nums.length;
      const variance = nums.reduce((sum,n) => sum + Math.pow(n-mean,2), 0) / nums.length;
      return [{ id: 'stdDev', label: 'Std Dev', value: Math.sqrt(variance).toFixed(4), primary: true }];
    },
  },
};

const gpaCalcConfig: Record<string, CalculatorConfig> = {
  'gpa-calculator': {
    id: 'gpa-calculator',
    title: 'GPA Calculator',
    description: 'Calculate GPA',
    icon: '🎓',
    category: 'math',
    keywords: ['gpa', 'grade'],
    inputs: [
      { id: 'grades', label: 'Grades (A,B,C...)', type: 'text', defaultValue: 'A,B,A' },
      { id: 'credits', label: 'Credits', type: 'text', defaultValue: '3,4,3' },
    ],
    calculate: (values) => {
      const grades = (values.grades as string || '').split(',').map(g => g.trim().toUpperCase());
      const credits = (values.credits as string || '').split(',').map(c => parseFloat(c.trim()));
      const gp: Record<string, number> = {'A':4,'B':3,'C':2,'D':1,'F':0};
      let tp = 0, tc = 0;
      grades.forEach((g,i) => { tp += (gp[g]||0) * (credits[i]||0); tc += credits[i]||0; });
      return [{ id: 'gpa', label: 'GPA', value: tc > 0 ? (tp/tc).toFixed(2) : '0', primary: true }];
    },
  },
};

const areaCalcConfig: Record<string, CalculatorConfig> = {
  'area-calculator': {
    id: 'area-calculator',
    title: 'Area Calculator',
    description: 'Calculate area of shapes',
    icon: '📐',
    category: 'math',
    keywords: ['area'],
    inputs: [
      { id: 'shape', label: 'Shape', type: 'select', defaultValue: 'rectangle', options: [
        { value: 'rectangle', label: 'Rectangle' },
        { value: 'circle', label: 'Circle' },
        { value: 'triangle', label: 'Triangle' },
      ]},
      { id: 'w', label: 'Width/Radius', type: 'number', defaultValue: 5 },
      { id: 'h', label: 'Height', type: 'number', defaultValue: 10 },
    ],
    calculate: (values) => {
      const shape = values.shape || 'rectangle';
      const w = Number(values.w) || 0;
      const h = Number(values.h) || 0;
      let area = 0;
      if (shape === 'rectangle') area = w * h;
      else if (shape === 'circle') area = Math.PI * w * w;
      else if (shape === 'triangle') area = 0.5 * w * h;
      return [{ id: 'area', label: 'Area', value: area.toFixed(2), primary: true }];
    },
  },
};

const quadraticCalcConfig: Record<string, CalculatorConfig> = {
  'quadratic-formula-calculator': {
    id: 'quadratic-formula-calculator',
    title: 'Quadratic Formula Calculator',
    description: 'Solve quadratic equations',
    icon: '✖️',
    category: 'math',
    keywords: ['quadratic', 'equation'],
    inputs: [
      { id: 'a', label: 'a (x²)', type: 'number', defaultValue: 1 },
      { id: 'b', label: 'b (x)', type: 'number', defaultValue: -5 },
      { id: 'c', label: 'c', type: 'number', defaultValue: 6 },
    ],
    calculate: (values) => {
      const a = Number(values.a) || 1;
      const b = Number(values.b) || 0;
      const c = Number(values.c) || 0;
      const disc = b * b - 4 * a * c;
      if (disc < 0) return [{ id: 'roots', label: 'Roots', value: 'Complex', primary: true }];
      const r1 = (-b + Math.sqrt(disc)) / (2 * a);
      const r2 = (-b - Math.sqrt(disc)) / (2 * a);
      return [{ id: 'roots', label: 'Roots', value: disc === 0 ? `${r1}` : `${r1}, ${r2}`, primary: true }];
    },
  },
};

const rootCalcConfig: Record<string, CalculatorConfig> = {
  'root-calculator': {
    id: 'root-calculator',
    title: 'Root Calculator',
    description: 'Calculate roots',
    icon: '√',
    category: 'math',
    keywords: ['root', 'sqrt'],
    inputs: [
      { id: 'number', label: 'Number', type: 'number', defaultValue: 64 },
      { id: 'root', label: 'Root', type: 'number', defaultValue: 2 },
    ],
    calculate: (values) => {
      const n = Number(values.number) || 0;
      const r = Number(values.root) || 2;
      return [{ id: 'result', label: `${r}th Root`, value: Math.pow(n, 1/r).toFixed(6), primary: true }];
    },
  },
};

export const additionalCalculatorConfigs = {
  ...additionalFinanceConfigs,
  ...paymentCalculatorConfig,
  ...amortizationCalculatorConfig,
  ...mortgagePayoffCalculatorConfig,
  ...k401CalculatorConfig,
  ...interestRateCalculatorConfig,
  ...houseAffordabilityCalculatorConfig,
  ...rentCalculatorConfig,
  ...marriageTaxCalculatorConfig,
  ...pensionCalculatorConfig,
  ...annuityCalculatorConfig,
  ...annuityPayoutCalculatorConfig,
  ...creditCardsPayoffCalculatorConfig,
  ...debtPayoffCalculatorConfig,
  ...debtConsolidationCalculatorConfig,
  ...repaymentCalculatorConfig,
  ...collegeCostCalculatorConfig,
  ...autoLeaseCalculatorConfig,
  ...averageReturnCalculatorConfig,
  ...businessLoanCalculatorConfig,
  ...debtToIncomeCalculatorConfig,
  ...realEstateCalculatorConfig,
  ...personalLoanCalculatorConfig,
  ...boatLoanCalculatorConfig,
  ...leaseCalculatorConfig,
  ...refinanceCalculatorConfig,
  ...budgetCalculatorConfig,
  ...rentalPropertyCalculatorConfig,
  ...irrCalculatorConfig,
  ...roiCalculatorConfig,
  ...aprCalculatorConfig,
  ...fhaLoanCalculatorConfig,
  ...vaMortgageCalculatorConfig,
  ...homeEquityLoanCalculatorConfig,
  ...helocCalculatorConfig,
  ...downPaymentCalculatorConfig,
  ...rentVsBuyCalculatorConfig,
  ...paybackPeriodCalculatorConfig,
  ...futureValueCalculatorConfig,
  ...mortgageCalculatorUkConfig,
  ...canadianMortgageCalculatorConfig,
  ...mortgageAmortizationCalculatorConfig,
  ...creditCardCalculatorConfig,
  ...autoLoanCalculatorConfig,
  ...studentLoanCalculatorConfig,
  ...studentLoanRepaymentCalculatorConfig,
  ...pregnancyCalculatorConfig,
  ...idealWeightCalculatorConfig,
  ...healthMacroCalculatorConfig,
  ...pregnancyWeightGainCalculatorConfig,
  ...pregnancyConceptionCalculatorConfig,
  ...dueDateCalculatorConfig,
  ...paceCalculatorConfig,
  ...armyBodyFatCalculatorConfig,
  ...carbohydrateCalculatorConfig,
  ...leanBodyMassCalculatorConfig,
  ...healthyWeightCalculatorConfig,
  ...caloriesBurnedCalculatorConfig,
  ...oneRepMaxCalculatorConfig,
  ...targetHeartRateCalculatorConfig,
  ...proteinCalculatorConfig,
  ...fatIntakeCalculatorConfig,
  ...tdeeCalculatorDetailedConfig,
  ...ovulationCalculatorConfig,
  ...conceptionCalculatorConfig,
  ...periodCalculatorConfig,
  ...gfrCalculatorConfig,
  ...bodyTypeCalculatorConfig,
  ...bodySurfaceAreaCalculatorConfig,
  ...bacCalculatorConfig,
  ...anorexicBMICalculatorConfig,
  ...weightWatcherPointsCalculatorConfig,
  ...overweightCalculatorConfig,
  ...fractionCalc,
  ...averageCalculatorConfig,
  ...ratioCalcConfig,
  ...triangleCalcConfig,
  ...volumeCalcConfig,
  ...slopeCalcConfig,
  ...probCalcConfig,
  ...distanceCalcConfig,
  ...circleCalcConfig,
  ...pythagCalcConfig,
  ...lcmCalcConfig,
  ...gcfCalcConfig,
  ...factorCalcConfig,
  ...stdDevCalcConfig,
  ...gpaCalcConfig,
  ...areaCalcConfig,
  ...quadraticCalcConfig,
  ...rootCalcConfig,
  // Time & Date
  ...timeDurationCalcConfig,
  ...hoursCalcConfig,
  ...timeCardCalcConfig,
  ...timeZoneCalcConfig,
  ...dayCounterConfig,
  ...dayOfWeekCalcConfig,
  ...dateCalculatorConfig,
  // Conversion
  ...fuelCostCalcConfig,
  ...voltageDropCalcConfig,
  ...btuCalcConfig,
  ...shoeSizeCalcConfig,
  ...mileageCalcConfig,
  ...densityCalcConfig,
  ...molarityCalcConfig,
  ...molecularWeightCalcConfig,
  ...bandwidthCalcConfig,
  // Construction
  ...squareFootageCalcConfig,
  ...concreteCalcConfig,
  ...tileCalcConfig,
  ...roofingCalcConfig,
  ...mulchCalcConfig,
  ...gravelCalcConfig,
  ...stairCalcConfig,
  // Science & Engineering
  ...ohmsLawCalcConfig,
  ...speedCalcConfig,
  ...resistorCalcConfig,
  ...electricityCalcConfig,
  ...hpCalcConfig,
  ...engineHpCalcConfig,
  // Statistics
  ...gradeCalcConfig,
  ...golfHandicapCalcConfig,
  // Other
  ...heightCalcConfig,
  ...weightCalcConfig,
  ...massCalcConfig,
  ...ipSubnetCalcConfig,
  ...braSizeCalcConfig,
  ...passwordGenConfig,
  ...diceRollerConfig,
  ...loveCalcConfig,
  ...gdpCalcConfig,
  ...sleepCalcConfig,
  ...tireSizeCalcConfig,
  ...windChillCalcConfig,
  ...heatIndexCalcConfig,
};
