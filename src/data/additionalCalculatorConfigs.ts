/**
 * Additional Calculator Configurations
 * This file contains configurations for calculators not in the main calculatorConfig.ts
 */

import { CalculatorConfig } from './calculatorConfig';

// Helper formatters
const formatCurrency = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
const formatPercent = (value: number) => `${value.toFixed(2)}%`;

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

// Export all additional configs
export const additionalCalculatorConfigs = {
  ...additionalFinanceConfigs,
};