/**
 * Centralized Calculator Configuration
 * This file serves as the single source of truth for all calculator configurations
 */

export interface CalculatorInput {
  id: string;
  label: string;
  unit?: string;
  defaultValue: number | string;
  type: 'number' | 'select' | 'text' | 'date';
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
  options?: { value: string | number; label: string }[];
  validation?: (value: any) => string | null; // Returns error message or null
}

export interface CalculatorResult {
  id: string;
  label: string;
  value: string | number;
  unit?: string;
  primary?: boolean;
  format?: (value: number) => string;
}

export interface CalculatorConfig {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: string;
  inputs: CalculatorInput[];
  calculate: (inputs: Record<string, any>) => CalculatorResult[];
  seoContent?: string;
  keywords: string[];
}

// Validation helpers
export const validators = {
  required: (value: any) => value === '' || value === null || value === undefined ? 'This field is required' : null,
  positive: (value: number) => value <= 0 ? 'Value must be positive' : null,
  nonNegative: (value: number) => value < 0 ? 'Value cannot be negative' : null,
  percentage: (value: number) => value < 0 || value > 100 ? 'Value must be between 0 and 100' : null,
  range: (min: number, max: number) => (value: number) => 
    value < min || value > max ? `Value must be between ${min} and ${max}` : null,
};

// Format helpers
export const formatters = {
  currency: (value: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);
  },
  percentage: (value: number, decimals: number = 2) => `${value.toFixed(decimals)}%`,
  number: (value: number, decimals: number = 2) => value.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }),
  date: (date: Date) => date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
};

// Calculator configurations registry
export const calculatorConfigs: Record<string, CalculatorConfig> = {
  // Finance Calculators
  'mortgage-calculator': {
    id: 'mortgage-calculator',
    title: 'Mortgage Calculator',
    description: 'Calculate monthly mortgage payments with taxes and insurance',
    icon: '🏠',
    category: 'finance',
    keywords: ['mortgage', 'home loan', 'monthly payment', 'principal', 'interest'],
    inputs: [
      {
        id: 'homePrice',
        label: 'Home Price',
        unit: '$',
        defaultValue: 300000,
        type: 'number',
        min: 1000,
        max: 10000000,
        step: 1000,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
      {
        id: 'downPayment',
        label: 'Down Payment',
        unit: '$',
        defaultValue: 60000,
        type: 'number',
        min: 0,
        max: 10000000,
        step: 1000,
        validation: (v) => validators.nonNegative(v),
      },
      {
        id: 'interestRate',
        label: 'Interest Rate',
        unit: '%',
        defaultValue: 6.5,
        type: 'number',
        min: 0.1,
        max: 30,
        step: 0.1,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
      {
        id: 'loanTerm',
        label: 'Loan Term',
        unit: 'years',
        defaultValue: 30,
        type: 'select',
        options: [
          { value: 10, label: '10 Years' },
          { value: 15, label: '15 Years' },
          { value: 20, label: '20 Years' },
          { value: 30, label: '30 Years' },
        ],
      },
      {
        id: 'propertyTax',
        label: 'Annual Property Tax',
        unit: '$',
        defaultValue: 3600,
        type: 'number',
        min: 0,
        step: 100,
      },
      {
        id: 'homeInsurance',
        label: 'Annual Home Insurance',
        unit: '$',
        defaultValue: 1200,
        type: 'number',
        min: 0,
        step: 100,
      },
    ],
    calculate: (inputs) => {
      const principal = inputs.homePrice - inputs.downPayment;
      const monthlyRate = inputs.interestRate / 100 / 12;
      const numPayments = inputs.loanTerm * 12;
      
      const monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const monthlyTax = inputs.propertyTax / 12;
      const monthlyInsurance = inputs.homeInsurance / 12;
      const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance;
      const totalInterest = (monthlyPI * numPayments) - principal;
      const totalCost = principal + totalInterest + inputs.propertyTax * inputs.loanTerm + inputs.homeInsurance * inputs.loanTerm;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatters.currency(totalMonthly), primary: true },
        { id: 'principalAndInterest', label: 'Principal & Interest', value: formatters.currency(monthlyPI) },
        { id: 'monthlyTax', label: 'Monthly Property Tax', value: formatters.currency(monthlyTax) },
        { id: 'monthlyInsurance', label: 'Monthly Insurance', value: formatters.currency(monthlyInsurance) },
        { id: 'loanAmount', label: 'Loan Amount', value: formatters.currency(principal) },
        { id: 'downPaymentPercent', label: 'Down Payment', value: formatters.percentage((inputs.downPayment / inputs.homePrice) * 100) },
        { id: 'totalInterest', label: 'Total Interest', value: formatters.currency(totalInterest) },
        { id: 'totalCost', label: 'Total Cost', value: formatters.currency(totalCost) },
      ];
    },
  },

  'loan-calculator': {
    id: 'loan-calculator',
    title: 'Loan Calculator',
    description: 'Calculate loan payments and total interest',
    icon: '💳',
    category: 'finance',
    keywords: ['loan', 'personal loan', 'car loan', 'debt', 'payment'],
    inputs: [
      {
        id: 'loanAmount',
        label: 'Loan Amount',
        unit: '$',
        defaultValue: 25000,
        type: 'number',
        min: 100,
        max: 1000000,
        step: 100,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
      {
        id: 'interestRate',
        label: 'Interest Rate',
        unit: '%',
        defaultValue: 5.5,
        type: 'number',
        min: 0.1,
        max: 30,
        step: 0.1,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
      {
        id: 'loanTerm',
        label: 'Loan Term',
        unit: 'years',
        defaultValue: 5,
        type: 'select',
        options: [
          { value: 1, label: '1 Year' },
          { value: 2, label: '2 Years' },
          { value: 3, label: '3 Years' },
          { value: 4, label: '4 Years' },
          { value: 5, label: '5 Years' },
          { value: 7, label: '7 Years' },
          { value: 10, label: '10 Years' },
        ],
      },
    ],
    calculate: (inputs) => {
      const principal = inputs.loanAmount;
      const monthlyRate = inputs.interestRate / 100 / 12;
      const numPayments = inputs.loanTerm * 12;
      
      const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
      const totalPayment = monthlyPayment * numPayments;
      const totalInterest = totalPayment - principal;
      
      return [
        { id: 'monthlyPayment', label: 'Monthly Payment', value: formatters.currency(monthlyPayment), primary: true },
        { id: 'totalPayment', label: 'Total Payment', value: formatters.currency(totalPayment) },
        { id: 'totalInterest', label: 'Total Interest', value: formatters.currency(totalInterest) },
      ];
    },
  },

  'bmi-calculator': {
    id: 'bmi-calculator',
    title: 'BMI Calculator',
    description: 'Calculate your Body Mass Index and health category',
    icon: '⚖️',
    category: 'health',
    keywords: ['bmi', 'weight', 'height', 'health', 'body mass'],
    inputs: [
      {
        id: 'height',
        label: 'Height',
        unit: 'cm',
        defaultValue: 170,
        type: 'number',
        min: 50,
        max: 300,
        step: 1,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
      {
        id: 'weight',
        label: 'Weight',
        unit: 'kg',
        defaultValue: 70,
        type: 'number',
        min: 20,
        max: 500,
        step: 0.1,
        validation: (v) => validators.required(v) || validators.positive(v),
      },
    ],
    calculate: (inputs) => {
      const heightM = inputs.height / 100;
      const bmi = inputs.weight / (heightM * heightM);
      let category = '';
      let healthRisk = '';
      
      if (bmi < 18.5) {
        category = 'Underweight';
        healthRisk = 'Malnutrition risk';
      } else if (bmi < 25) {
        category = 'Normal weight';
        healthRisk = 'Low risk';
      } else if (bmi < 30) {
        category = 'Overweight';
        healthRisk = 'Moderate risk';
      } else if (bmi < 35) {
        category = 'Obese Class I';
        healthRisk = 'High risk';
      } else if (bmi < 40) {
        category = 'Obese Class II';
        healthRisk = 'Very high risk';
      } else {
        category = 'Obese Class III';
        healthRisk = 'Extremely high risk';
      }
      
      return [
        { id: 'bmi', label: 'Your BMI', value: bmi.toFixed(1), primary: true },
        { id: 'category', label: 'Category', value: category },
        { id: 'healthRisk', label: 'Health Risk', value: healthRisk },
        { id: 'healthyWeight', label: 'Healthy Weight Range', value: `${(18.5 * heightM * heightM).toFixed(1)} - ${(24.9 * heightM * heightM).toFixed(1)} kg` },
      ];
    },
  },

  'percentage-calculator': {
    id: 'percentage-calculator',
    title: 'Percentage Calculator',
    description: 'Calculate percentages, increases, and decreases',
    icon: '📊',
    category: 'math',
    keywords: ['percentage', 'percent', 'increase', 'decrease', 'ratio'],
    inputs: [
      {
        id: 'value1',
        label: 'What is',
        unit: '%',
        defaultValue: 20,
        type: 'number',
        min: -1000,
        max: 1000,
        step: 0.1,
      },
      {
        id: 'value2',
        label: 'of',
        unit: '',
        defaultValue: 150,
        type: 'number',
        min: -1000000,
        max: 1000000,
        step: 1,
      },
    ],
    calculate: (inputs) => {
      const result = (inputs.value1 / 100) * inputs.value2;
      return [
        { id: 'result', label: 'Result', value: formatters.number(result, 2), primary: true },
      ];
    },
  },

  'age-calculator': {
    id: 'age-calculator',
    title: 'Age Calculator',
    description: 'Calculate your exact age in years, months, and days',
    icon: '🎂',
    category: 'time',
    keywords: ['age', 'birthday', 'birth date', 'years', 'old'],
    inputs: [
      {
        id: 'birthDate',
        label: 'Date of Birth',
        defaultValue: '2000-01-01',
        type: 'date',
        validation: (v) => validators.required(v),
      },
    ],
    calculate: (inputs) => {
      const birth = new Date(inputs.birthDate);
      const now = new Date();
      
      let years = now.getFullYear() - birth.getFullYear();
      let months = now.getMonth() - birth.getMonth();
      let days = now.getDate() - birth.getDate();
      
      if (days < 0) {
        months--;
        days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      }
      
      if (months < 0) {
        years--;
        months += 12;
      }
      
      const totalDays = Math.floor((now.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));
      const totalWeeks = Math.floor(totalDays / 7);
      const totalMonths = years * 12 + months;
      
      return [
        { id: 'age', label: 'Your Age', value: `${years} years, ${months} months, ${days} days`, primary: true },
        { id: 'totalDays', label: 'Total Days', value: totalDays.toLocaleString() },
        { id: 'totalWeeks', label: 'Total Weeks', value: totalWeeks.toLocaleString() },
        { id: 'totalMonths', label: 'Total Months', value: totalMonths.toLocaleString() },
        { id: 'nextBirthday', label: 'Days Until Next Birthday', value: calculateDaysToNextBirthday(birth, now).toString() },
      ];
    },
  },

  // Additional High-Traffic Calculators
  'fraction-calculator': {
    id: 'fraction-calculator',
    title: 'Fraction Calculator',
    description: 'Add, subtract, multiply, and divide fractions with step-by-step solutions',
    icon: '🔢',
    category: 'math',
    keywords: ['fraction', 'add fractions', 'subtract fractions', 'multiply fractions', 'divide fractions'],
    inputs: [
      { id: 'num1', label: 'Numerator 1', defaultValue: 1, type: 'number', min: -1000, max: 1000 },
      { id: 'den1', label: 'Denominator 1', defaultValue: 2, type: 'number', min: 1, max: 1000, validation: (v) => validators.required(v) || validators.positive(v) },
      { id: 'operation', label: 'Operation', defaultValue: '+', type: 'select', options: [{ value: '+', label: '+' }, { value: '-', label: '-' }, { value: '×', label: '×' }, { value: '÷', label: '÷' }] },
      { id: 'num2', label: 'Numerator 2', defaultValue: 1, type: 'number', min: -1000, max: 1000 },
      { id: 'den2', label: 'Denominator 2', defaultValue: 3, type: 'number', min: 1, max: 1000, validation: (v) => validators.required(v) || validators.positive(v) },
    ],
    calculate: (inputs) => {
      const n1 = inputs.num1, d1 = inputs.den1, n2 = inputs.num2, d2 = inputs.den2;
      let resultNum, resultDen;
      
      switch (inputs.operation) {
        case '+':
          resultNum = n1 * d2 + n2 * d1;
          resultDen = d1 * d2;
          break;
        case '-':
          resultNum = n1 * d2 - n2 * d1;
          resultDen = d1 * d2;
          break;
        case '×':
          resultNum = n1 * n2;
          resultDen = d1 * d2;
          break;
        case '÷':
          resultNum = n1 * d2;
          resultDen = d1 * n2;
          break;
        default:
          resultNum = 0;
          resultDen = 1;
      }
      
      const gcd = (a: number, b: number): number => b === 0 ? a : gcd(b, a % b);
      const divisor = gcd(Math.abs(resultNum), Math.abs(resultDen));
      const simplifiedNum = resultNum / divisor;
      const simplifiedDen = resultDen / divisor;
      
      return [
        { id: 'result', label: 'Result', value: `${simplifiedNum}/${simplifiedDen}`, primary: true },
        { id: 'decimal', label: 'Decimal', value: (simplifiedNum / simplifiedDen).toFixed(4) },
        { id: 'mixed', label: 'Mixed Number', value: simplifiedDen === 1 ? `${simplifiedNum}` : `${Math.floor(simplifiedNum / simplifiedDen)} ${simplifiedNum % simplifiedDen}/${simplifiedDen}` },
      ];
    },
  },

  'average-calculator': {
    id: 'average-calculator',
    title: 'Average Calculator',
    description: 'Calculate the mean, median, mode, and range of a set of numbers',
    icon: '📊',
    category: 'math',
    keywords: ['average', 'mean', 'median', 'mode', 'range'],
    inputs: [
      { id: 'numbers', label: 'Numbers (comma separated)', defaultValue: '10, 20, 30, 40, 50', type: 'text' as any, placeholder: '1, 2, 3, 4, 5' },
    ],
    calculate: (inputs) => {
      const nums = inputs.numbers.split(',').map((n: string) => parseFloat(n.trim())).filter((n: number) => !isNaN(n));
      if (nums.length === 0) return [{ id: 'error', label: 'Error', value: 'Please enter valid numbers' }];
      
      const sum = nums.reduce((a: number, b: number) => a + b, 0);
      const mean = sum / nums.length;
      const sorted = [...nums].sort((a, b) => a - b);
      const median = nums.length % 2 === 0 ? (sorted[nums.length / 2 - 1] + sorted[nums.length / 2]) / 2 : sorted[Math.floor(nums.length / 2)];
      const range = Math.max(...nums) - Math.min(...nums);
      
      // Calculate mode
      const frequency: Record<number, number> = {};
      nums.forEach((n: number) => frequency[n] = (frequency[n] || 0) + 1);
      const maxFreq = Math.max(...Object.values(frequency));
      const modes = Object.keys(frequency).filter(k => frequency[parseInt(k)] === maxFreq).map(Number);
      
      return [
        { id: 'mean', label: 'Mean (Average)', value: mean.toFixed(2), primary: true },
        { id: 'median', label: 'Median', value: median.toFixed(2) },
        { id: 'mode', label: 'Mode', value: modes.length === nums.length ? 'No mode' : modes.join(', ') },
        { id: 'range', label: 'Range', value: range.toString() },
        { id: 'min', label: 'Minimum', value: Math.min(...nums).toString() },
        { id: 'max', label: 'Maximum', value: Math.max(...nums).toString() },
        { id: 'count', label: 'Count', value: nums.length.toString() },
        { id: 'sum', label: 'Sum', value: sum.toString() },
      ];
    },
  },

  'area-calculator': {
    id: 'area-calculator',
    title: 'Area Calculator',
    description: 'Calculate the area of various shapes including square, rectangle, triangle, circle',
    icon: '📐',
    category: 'math',
    keywords: ['area', 'square', 'rectangle', 'triangle', 'circle'],
    inputs: [
      { id: 'shape', label: 'Shape', defaultValue: 'rectangle', type: 'select', options: [{ value: 'rectangle', label: 'Rectangle' }, { value: 'square', label: 'Square' }, { value: 'triangle', label: 'Triangle' }, { value: 'circle', label: 'Circle' }] },
      { id: 'length', label: 'Length', defaultValue: 10, type: 'number', min: 0, max: 10000 },
      { id: 'width', label: 'Width', defaultValue: 5, type: 'number', min: 0, max: 10000 },
      { id: 'radius', label: 'Radius', defaultValue: 5, type: 'number', min: 0, max: 10000 },
    ],
    calculate: (inputs) => {
      let area = 0;
      let shape = inputs.shape;
      
      switch (shape) {
        case 'rectangle':
          area = inputs.length * inputs.width;
          break;
        case 'square':
          area = inputs.length * inputs.length;
          break;
        case 'triangle':
          area = 0.5 * inputs.length * inputs.width;
          break;
        case 'circle':
          area = Math.PI * inputs.radius * inputs.radius;
          break;
      }
      
      return [
        { id: 'area', label: 'Area', value: area.toFixed(2), primary: true },
        { id: 'shape', label: 'Shape', value: shape.charAt(0).toUpperCase() + shape.slice(1) },
      ];
    },
  },

  'volume-calculator': {
    id: 'volume-calculator',
    title: 'Volume Calculator',
    description: 'Calculate the volume of various 3D shapes',
    icon: '📦',
    category: 'math',
    keywords: ['volume', 'cube', 'sphere', 'cylinder', 'cone'],
    inputs: [
      { id: 'shape', label: 'Shape', defaultValue: 'cube', type: 'select', options: [{ value: 'cube', label: 'Cube' }, { value: 'sphere', label: 'Sphere' }, { value: 'cylinder', label: 'Cylinder' }, { value: 'cone', label: 'Cone' }] },
      { id: 'side', label: 'Side Length', defaultValue: 5, type: 'number', min: 0, max: 10000 },
      { id: 'radius', label: 'Radius', defaultValue: 5, type: 'number', min: 0, max: 10000 },
      { id: 'height', label: 'Height', defaultValue: 10, type: 'number', min: 0, max: 10000 },
    ],
    calculate: (inputs) => {
      let volume = 0;
      const shape = inputs.shape;
      
      switch (shape) {
        case 'cube':
          volume = inputs.side ** 3;
          break;
        case 'sphere':
          volume = (4/3) * Math.PI * inputs.radius ** 3;
          break;
        case 'cylinder':
          volume = Math.PI * inputs.radius ** 2 * inputs.height;
          break;
        case 'cone':
          volume = (1/3) * Math.PI * inputs.radius ** 2 * inputs.height;
          break;
      }
      
      return [
        { id: 'volume', label: 'Volume', value: volume.toFixed(2), primary: true },
        { id: 'shape', label: 'Shape', value: shape.charAt(0).toUpperCase() + shape.slice(1) },
      ];
    },
  },

  'triangle-calculator': {
    id: 'triangle-calculator',
    title: 'Triangle Calculator',
    description: 'Calculate triangle properties including area, perimeter, and angles',
    icon: '🔺',
    category: 'math',
    keywords: ['triangle', 'area', 'perimeter', 'angles', 'pythagorean'],
    inputs: [
      { id: 'sideA', label: 'Side A', defaultValue: 3, type: 'number', min: 0.1, max: 10000 },
      { id: 'sideB', label: 'Side B', defaultValue: 4, type: 'number', min: 0.1, max: 10000 },
      { id: 'sideC', label: 'Side C', defaultValue: 5, type: 'number', min: 0.1, max: 10000 },
    ],
    calculate: (inputs) => {
      const a = inputs.sideA, b = inputs.sideB, c = inputs.sideC;
      const perimeter = a + b + c;
      const s = perimeter / 2; // semi-perimeter
      const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
      
      // Calculate angles using law of cosines
      const angleA = Math.acos((b**2 + c**2 - a**2) / (2 * b * c)) * (180 / Math.PI);
      const angleB = Math.acos((a**2 + c**2 - b**2) / (2 * a * c)) * (180 / Math.PI);
      const angleC = 180 - angleA - angleB;
      
      // Check if right triangle
      const isRight = Math.abs(a**2 + b**2 - c**2) < 0.0001 || Math.abs(a**2 + c**2 - b**2) < 0.0001 || Math.abs(b**2 + c**2 - a**2) < 0.0001;
      
      return [
        { id: 'area', label: 'Area', value: area.toFixed(2), primary: true },
        { id: 'perimeter', label: 'Perimeter', value: perimeter.toFixed(2) },
        { id: 'angleA', label: 'Angle A', value: `${angleA.toFixed(1)}°` },
        { id: 'angleB', label: 'Angle B', value: `${angleB.toFixed(1)}°` },
        { id: 'angleC', label: 'Angle C', value: `${angleC.toFixed(1)}°` },
        { id: 'type', label: 'Type', value: isRight ? 'Right Triangle' : 'Oblique Triangle' },
      ];
    },
  },

  'date-calculator': {
    id: 'date-calculator',
    title: 'Date Calculator',
    description: 'Calculate the difference between dates or add/subtract days from a date',
    icon: '📅',
    category: 'time',
    keywords: ['date', 'days between', 'date difference', 'add days', 'subtract days'],
    inputs: [
      { id: 'operation', label: 'Operation', defaultValue: 'difference', type: 'select', options: [{ value: 'difference', label: 'Days Between Dates' }, { value: 'add', label: 'Add Days to Date' }, { value: 'subtract', label: 'Subtract Days from Date' }] },
      { id: 'startDate', label: 'Start Date', defaultValue: '2024-01-01', type: 'date' },
      { id: 'endDate', label: 'End Date', defaultValue: '2024-12-31', type: 'date' },
      { id: 'days', label: 'Days to Add/Subtract', defaultValue: 30, type: 'number', min: 0, max: 3650 },
    ],
    calculate: (inputs) => {
      const start = new Date(inputs.startDate);
      const end = new Date(inputs.endDate);
      
      if (inputs.operation === 'difference') {
        const diffTime = Math.abs(end.getTime() - start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        const weeks = Math.floor(diffDays / 7);
        const months = Math.floor(diffDays / 30.44);
        const years = (diffDays / 365.25).toFixed(1);
        
        return [
          { id: 'days', label: 'Days Between', value: diffDays.toString(), primary: true },
          { id: 'weeks', label: 'Weeks', value: weeks.toString() },
          { id: 'months', label: 'Months (approx)', value: months.toString() },
          { id: 'years', label: 'Years (approx)', value: `${years} years` },
        ];
      } else {
        const resultDate = new Date(start);
        if (inputs.operation === 'add') {
          resultDate.setDate(resultDate.getDate() + inputs.days);
        } else {
          resultDate.setDate(resultDate.getDate() - inputs.days);
        }
        
        return [
          { id: 'resultDate', label: 'Result Date', value: resultDate.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), primary: true },
          { id: 'dayOfWeek', label: 'Day of Week', value: resultDate.toLocaleDateString('en-US', { weekday: 'long' }) },
        ];
      }
    },
  },

  'calorie-calculator': {
    id: 'calorie-calculator',
    title: 'Calorie Calculator',
    description: 'Calculate your daily calorie needs based on your goals and activity level',
    icon: '🔥',
    category: 'health',
    keywords: ['calories', 'calorie intake', 'weight loss', 'weight gain', 'TDEE'],
    inputs: [
      { id: 'gender', label: 'Gender', defaultValue: 'male', type: 'select', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', defaultValue: 30, type: 'number', min: 13, max: 100 },
      { id: 'height', label: 'Height (cm)', defaultValue: 170, type: 'number', min: 100, max: 250 },
      { id: 'weight', label: 'Weight (kg)', defaultValue: 70, type: 'number', min: 30, max: 300 },
      { id: 'activity', label: 'Activity Level', defaultValue: 'moderate', type: 'select', options: [{ value: 'sedentary', label: 'Sedentary (little/no exercise)' }, { value: 'light', label: 'Light (1-3 days/week)' }, { value: 'moderate', label: 'Moderate (3-5 days/week)' }, { value: 'active', label: 'Active (6-7 days/week)' }, { value: 'very_active', label: 'Very Active (hard exercise)' }] },
      { id: 'goal', label: 'Goal', defaultValue: 'maintain', type: 'select', options: [{ value: 'lose', label: 'Lose Weight (-500 cal)' }, { value: 'maintain', label: 'Maintain Weight' }, { value: 'gain', label: 'Gain Weight (+500 cal)' }] },
    ],
    calculate: (inputs) => {
      // Calculate BMR using Mifflin-St Jeor equation
      let bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age;
      bmr += inputs.gender === 'male' ? 5 : -161;
      
      // Activity multipliers
      const activityMultipliers: Record<string, number> = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9,
      };
      
      const tdee = bmr * (activityMultipliers[inputs.activity] || 1.55);
      
      // Goal adjustments
      let targetCalories = tdee;
      if (inputs.goal === 'lose') targetCalories -= 500;
      if (inputs.goal === 'gain') targetCalories += 500;
      
      // Macro split (40% carbs, 30% protein, 30% fat)
      const carbs = (targetCalories * 0.4) / 4;
      const protein = (targetCalories * 0.3) / 4;
      const fat = (targetCalories * 0.3) / 9;
      
      return [
        { id: 'tdee', label: 'Daily Calories (TDEE)', value: Math.round(tdee).toString(), primary: true },
        { id: 'target', label: 'Target Calories', value: `${Math.round(targetCalories)} cal/day` },
        { id: 'bmr', label: 'BMR', value: `${Math.round(bmr)} cal/day` },
        { id: 'carbs', label: 'Carbs', value: `${Math.round(carbs)}g` },
        { id: 'protein', label: 'Protein', value: `${Math.round(protein)}g` },
        { id: 'fat', label: 'Fat', value: `${Math.round(fat)}g` },
      ];
    },
  },

  'tdee-calculator': {
    id: 'tdee-calculator',
    title: 'TDEE Calculator',
    description: 'Calculate your Total Daily Energy Expenditure',
    icon: '⚡',
    category: 'health',
    keywords: ['TDEE', 'total daily energy expenditure', 'calories', 'metabolism'],
    inputs: [
      { id: 'gender', label: 'Gender', defaultValue: 'male', type: 'select', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', defaultValue: 30, type: 'number', min: 13, max: 100 },
      { id: 'height', label: 'Height (cm)', defaultValue: 170, type: 'number', min: 100, max: 250 },
      { id: 'weight', label: 'Weight (kg)', defaultValue: 70, type: 'number', min: 30, max: 300 },
      { id: 'activity', label: 'Activity Level', defaultValue: 'moderate', type: 'select', options: [{ value: 'sedentary', label: 'Sedentary' }, { value: 'light', label: 'Light' }, { value: 'moderate', label: 'Moderate' }, { value: 'active', label: 'Active' }, { value: 'very_active', label: 'Very Active' }] },
    ],
    calculate: (inputs) => {
      let bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age;
      bmr += inputs.gender === 'male' ? 5 : -161;
      
      const activityMultipliers: Record<string, number> = {
        sedentary: 1.2,
        light: 1.375,
        moderate: 1.55,
        active: 1.725,
        very_active: 1.9,
      };
      
      const tdee = bmr * (activityMultipliers[inputs.activity] || 1.55);
      
      return [
        { id: 'tdee', label: 'TDEE', value: `${Math.round(tdee)} calories/day`, primary: true },
        { id: 'bmr', label: 'BMR', value: `${Math.round(bmr)} calories/day` },
        { id: 'lose', label: 'Weight Loss', value: `${Math.round(tdee - 500)} cal/day` },
        { id: 'gain', label: 'Weight Gain', value: `${Math.round(tdee + 500)} cal/day` },
      ];
    },
  },

  'body-fat-calculator': {
    id: 'body-fat-calculator',
    title: 'Body Fat Calculator',
    description: 'Estimate your body fat percentage using the US Navy method',
    icon: '💪',
    category: 'health',
    keywords: ['body fat', 'body fat percentage', 'navy method', 'fitness'],
    inputs: [
      { id: 'gender', label: 'Gender', defaultValue: 'male', type: 'select', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', defaultValue: 30, type: 'number', min: 18, max: 80 },
      { id: 'height', label: 'Height (cm)', defaultValue: 170, type: 'number', min: 100, max: 250 },
      { id: 'neck', label: 'Neck Circumference (cm)', defaultValue: 38, type: 'number', min: 20, max: 100 },
      { id: 'waist', label: 'Waist Circumference (cm)', defaultValue: 85, type: 'number', min: 40, max: 200 },
      { id: 'hip', label: 'Hip Circumference (cm) - Females only', defaultValue: 100, type: 'number', min: 50, max: 200 },
    ],
    calculate: (inputs) => {
      let bodyFat = 0;
      
      if (inputs.gender === 'male') {
        bodyFat = 86.010 * Math.log10(inputs.waist - inputs.neck) - 70.041 * Math.log10(inputs.height) + 36.76;
      } else {
        bodyFat = 163.205 * Math.log10(inputs.waist + inputs.hip - inputs.neck) - 97.684 * Math.log10(inputs.height) - 78.387;
      }
      
      bodyFat = Math.max(2, Math.min(60, bodyFat)); // Clamp between 2-60%
      
      let category = '';
      if (inputs.gender === 'male') {
        if (bodyFat < 8) category = 'Essential Fat';
        else if (bodyFat < 20) category = 'Athletic';
        else if (bodyFat < 25) category = 'Average';
        else category = 'Obese';
      } else {
        if (bodyFat < 21) category = 'Essential Fat/Athletic';
        else if (bodyFat < 31) category = 'Average';
        else category = 'Obese';
      }
      
      return [
        { id: 'bodyFat', label: 'Body Fat Percentage', value: `${bodyFat.toFixed(1)}%`, primary: true },
        { id: 'category', label: 'Category', value: category },
        { id: 'leanMass', label: 'Lean Body Mass', value: `${(inputs.weight * (1 - bodyFat / 100)).toFixed(1)} kg` },
        { id: 'fatMass', label: 'Fat Mass', value: `${(inputs.weight * bodyFat / 100).toFixed(1)} kg` },
      ];
    },
  },

  'bmr-calculator': {
    id: 'bmr-calculator',
    title: 'BMR Calculator',
    description: 'Calculate your Basal Metabolic Rate - calories burned at rest',
    icon: '🔬',
    category: 'health',
    keywords: ['BMR', 'basal metabolic rate', 'metabolism', 'calories at rest'],
    inputs: [
      { id: 'gender', label: 'Gender', defaultValue: 'male', type: 'select', options: [{ value: 'male', label: 'Male' }, { value: 'female', label: 'Female' }] },
      { id: 'age', label: 'Age', defaultValue: 30, type: 'number', min: 13, max: 100 },
      { id: 'height', label: 'Height (cm)', defaultValue: 170, type: 'number', min: 100, max: 250 },
      { id: 'weight', label: 'Weight (kg)', defaultValue: 70, type: 'number', min: 30, max: 300 },
    ],
    calculate: (inputs) => {
      // Mifflin-St Jeor Equation
      let bmr = 10 * inputs.weight + 6.25 * inputs.height - 5 * inputs.age;
      bmr += inputs.gender === 'male' ? 5 : -161;
      
      // Harris-Benedict Equation (original)
      let bmrHB = 0;
      if (inputs.gender === 'male') {
        bmrHB = 66.5 + (13.75 * inputs.weight) + (5.003 * inputs.height) - (6.75 * inputs.age);
      } else {
        bmrHB = 655.1 + (9.563 * inputs.weight) + (1.850 * inputs.height) - (4.676 * inputs.age);
      }
      
      return [
        { id: 'bmr', label: 'BMR (Mifflin-St Jeor)', value: `${Math.round(bmr)} calories/day`, primary: true },
        { id: 'bmrHB', label: 'BMR (Harris-Benedict)', value: `${Math.round(bmrHB)} calories/day` },
        { id: 'sedentary', label: 'Sedentary (×1.2)', value: `${Math.round(bmr * 1.2)} cal/day` },
        { id: 'moderate', label: 'Moderate (×1.55)', value: `${Math.round(bmr * 1.55)} cal/day` },
        { id: 'active', label: 'Active (×1.9)', value: `${Math.round(bmr * 1.9)} cal/day` },
      ];
    },
  },

  'currency-converter': {
    id: 'currency-converter',
    title: 'Currency Converter',
    description: 'Convert between major world currencies',
    icon: '💱',
    category: 'conversion',
    keywords: ['currency', 'exchange rate', 'USD', 'EUR', 'GBP', 'JPY'],
    inputs: [
      { id: 'amount', label: 'Amount', defaultValue: 100, type: 'number', min: 0, max: 1000000 },
      { id: 'fromCurrency', label: 'From', defaultValue: 'USD', type: 'select', options: [{ value: 'USD', label: 'USD - US Dollar' }, { value: 'EUR', label: 'EUR - Euro' }, { value: 'GBP', label: 'GBP - British Pound' }, { value: 'JPY', label: 'JPY - Japanese Yen' }, { value: 'INR', label: 'INR - Indian Rupee' }, { value: 'CAD', label: 'CAD - Canadian Dollar' }, { value: 'AUD', label: 'AUD - Australian Dollar' }] },
      { id: 'toCurrency', label: 'To', defaultValue: 'EUR', type: 'select', options: [{ value: 'USD', label: 'USD - US Dollar' }, { value: 'EUR', label: 'EUR - Euro' }, { value: 'GBP', label: 'GBP - British Pound' }, { value: 'JPY', label: 'JPY - Japanese Yen' }, { value: 'INR', label: 'INR - Indian Rupee' }, { value: 'CAD', label: 'CAD - Canadian Dollar' }, { value: 'AUD', label: 'AUD - Australian Dollar' }] },
    ],
    calculate: (inputs) => {
      // Simplified exchange rates (would need API for real-time)
      const rates: Record<string, number> = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        JPY: 110.0,
        INR: 74.5,
        CAD: 1.25,
        AUD: 1.35,
      };
      
      const fromRate = rates[inputs.fromCurrency] || 1;
      const toRate = rates[inputs.toCurrency] || 1;
      const result = inputs.amount * (toRate / fromRate);
      
      return [
        { id: 'result', label: 'Converted Amount', value: `${result.toFixed(2)} ${inputs.toCurrency}`, primary: true },
        { id: 'rate', label: 'Exchange Rate', value: `1 ${inputs.fromCurrency} = ${(toRate / fromRate).toFixed(4)} ${inputs.toCurrency}` },
      ];
    },
  },

  'temperature-converter': {
    id: 'temperature-converter',
    title: 'Temperature Converter',
    description: 'Convert between Celsius, Fahrenheit, and Kelvin',
    icon: '🌡️',
    category: 'conversion',
    keywords: ['temperature', 'celsius', 'fahrenheit', 'kelvin', 'convert'],
    inputs: [
      { id: 'value', label: 'Temperature Value', defaultValue: 25, type: 'number', min: -273.15, max: 10000 },
      { id: 'fromUnit', label: 'From Unit', defaultValue: 'C', type: 'select', options: [{ value: 'C', label: 'Celsius (°C)' }, { value: 'F', label: 'Fahrenheit (°F)' }, { value: 'K', label: 'Kelvin (K)' }] },
    ],
    calculate: (inputs) => {
      const val = inputs.value;
      let celsius = val;
      
      // Convert to Celsius first
      if (inputs.fromUnit === 'F') {
        celsius = (val - 32) * 5/9;
      } else if (inputs.fromUnit === 'K') {
        celsius = val - 273.15;
      }
      
      // Convert from Celsius to all units
      const fahrenheit = celsius * 9/5 + 32;
      const kelvin = celsius + 273.15;
      
      return [
        { id: 'celsius', label: 'Celsius', value: `${celsius.toFixed(2)} °C`, primary: inputs.fromUnit !== 'C' },
        { id: 'fahrenheit', label: 'Fahrenheit', value: `${fahrenheit.toFixed(2)} °F`, primary: inputs.fromUnit === 'F' },
        { id: 'kelvin', label: 'Kelvin', value: `${kelvin.toFixed(2)} K`, primary: inputs.fromUnit === 'K' },
      ];
    },
  },

  'length-converter': {
    id: 'length-converter',
    title: 'Length Converter',
    description: 'Convert between different units of length',
    icon: '📏',
    category: 'conversion',
    keywords: ['length', 'meter', 'foot', 'inch', 'kilometer', 'mile'],
    inputs: [
      { id: 'value', label: 'Value', defaultValue: 1, type: 'number', min: 0, max: 1000000 },
      { id: 'fromUnit', label: 'From Unit', defaultValue: 'm', type: 'select', options: [{ value: 'km', label: 'Kilometer' }, { value: 'm', label: 'Meter' }, { value: 'cm', label: 'Centimeter' }, { value: 'mm', label: 'Millimeter' }, { value: 'mi', label: 'Mile' }, { value: 'yd', label: 'Yard' }, { value: 'ft', label: 'Foot' }, { value: 'in', label: 'Inch' }] },
    ],
    calculate: (inputs) => {
      const toMeters: Record<string, number> = {
        km: 1000, m: 1, cm: 0.01, mm: 0.001, mi: 1609.34, yd: 0.9144, ft: 0.3048, in: 0.0254,
      };
      
      const meters = inputs.value * toMeters[inputs.fromUnit];
      
      const results = [
        { id: 'km', label: 'Kilometers', value: `${(meters / 1000).toFixed(4)} km` },
        { id: 'm', label: 'Meters', value: `${meters.toFixed(4)} m`, primary: inputs.fromUnit === 'm' },
        { id: 'cm', label: 'Centimeters', value: `${(meters * 100).toFixed(2)} cm` },
        { id: 'mm', label: 'Millimeters', value: `${(meters * 1000).toFixed(1)} mm` },
        { id: 'mi', label: 'Miles', value: `${(meters / 1609.34).toFixed(6)} mi` },
        { id: 'yd', label: 'Yards', value: `${(meters / 0.9144).toFixed(4)} yd` },
        { id: 'ft', label: 'Feet', value: `${(meters / 0.3048).toFixed(4)} ft`, primary: inputs.fromUnit === 'ft' },
        { id: 'in', label: 'Inches', value: `${(meters / 0.0254).toFixed(2)} in`, primary: inputs.fromUnit === 'in' },
      ];
      
      return results;
    },
  },

  'weight-converter': {
    id: 'weight-converter',
    title: 'Weight Converter',
    description: 'Convert between different units of weight',
    icon: '⚖️',
    category: 'conversion',
    keywords: ['weight', 'kg', 'pound', 'ounce', 'gram', 'stone'],
    inputs: [
      { id: 'value', label: 'Value', defaultValue: 1, type: 'number', min: 0, max: 100000 },
      { id: 'fromUnit', label: 'From Unit', defaultValue: 'kg', type: 'select', options: [{ value: 'kg', label: 'Kilogram' }, { value: 'g', label: 'Gram' }, { value: 'mg', label: 'Milligram' }, { value: 'lb', label: 'Pound' }, { value: 'oz', label: 'Ounce' }, { value: 'st', label: 'Stone' }] },
    ],
    calculate: (inputs) => {
      const toKg: Record<string, number> = {
        kg: 1, g: 0.001, mg: 0.000001, lb: 0.453592, oz: 0.0283495, st: 6.35029,
      };
      
      const kg = inputs.value * toKg[inputs.fromUnit];
      
      return [
        { id: 'kg', label: 'Kilograms', value: `${kg.toFixed(4)} kg`, primary: inputs.fromUnit === 'kg' },
        { id: 'g', label: 'Grams', value: `${(kg * 1000).toFixed(2)} g` },
        { id: 'mg', label: 'Milligrams', value: `${(kg * 1000000).toFixed(0)} mg` },
        { id: 'lb', label: 'Pounds', value: `${(kg / 0.453592).toFixed(4)} lb`, primary: inputs.fromUnit === 'lb' },
        { id: 'oz', label: 'Ounces', value: `${(kg / 0.0283495).toFixed(2)} oz`, primary: inputs.fromUnit === 'oz' },
        { id: 'st', label: 'Stone', value: `${(kg / 6.35029).toFixed(4)} st`, primary: inputs.fromUnit === 'st' },
      ];
    },
  },

  'square-footage-calculator': {
    id: 'square-footage-calculator',
    title: 'Square Footage Calculator',
    description: 'Calculate the square footage of a room or area',
    icon: '🏠',
    category: 'construction',
    keywords: ['square footage', 'area', 'room size', 'floor space'],
    inputs: [
      { id: 'length', label: 'Length (feet)', defaultValue: 12, type: 'number', min: 0, max: 1000 },
      { id: 'width', label: 'Width (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
    ],
    calculate: (inputs) => {
      const sqft = inputs.length * inputs.width;
      const sqm = sqft * 0.092903;
      const sqyd = sqft / 9;
      const acres = sqft / 43560;
      
      return [
        { id: 'sqft', label: 'Square Feet', value: `${sqft.toFixed(2)} sq ft`, primary: true },
        { id: 'sqm', label: 'Square Meters', value: `${sqm.toFixed(2)} sq m` },
        { id: 'sqyd', label: 'Square Yards', value: `${sqyd.toFixed(2)} sq yd` },
        { id: 'acres', label: 'Acres', value: `${acres.toFixed(4)} acres` },
      ];
    },
  },

  'concrete-calculator': {
    id: 'concrete-calculator',
    title: 'Concrete Calculator',
    description: 'Calculate the amount of concrete needed for your project',
    icon: '🏗️',
    category: 'construction',
    keywords: ['concrete', 'slab', 'footing', 'volume', 'bags'],
    inputs: [
      { id: 'length', label: 'Length (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
      { id: 'width', label: 'Width (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
      { id: 'depth', label: 'Depth (inches)', defaultValue: 4, type: 'number', min: 0, max: 100 },
    ],
    calculate: (inputs) => {
      const volumeCuFt = inputs.length * inputs.width * (inputs.depth / 12);
      const volumeCuYd = volumeCuFt / 27;
      const bags80lb = volumeCuFt / 0.6; // 80lb bag yields ~0.6 cu ft
      const bags60lb = volumeCuFt / 0.45; // 60lb bag yields ~0.45 cu ft
      
      return [
        { id: 'volume', label: 'Volume', value: `${volumeCuYd.toFixed(2)} cubic yards`, primary: true },
        { id: 'cuft', label: 'Cubic Feet', value: `${volumeCuFt.toFixed(2)} cu ft` },
        { id: 'bags80', label: '80lb Bags', value: `${Math.ceil(bags80lb)} bags` },
        { id: 'bags60', label: '60lb Bags', value: `${Math.ceil(bags60lb)} bags` },
      ];
    },
  },

  'gravel-calculator': {
    id: 'gravel-calculator',
    title: 'Gravel Calculator',
    description: 'Calculate the amount of gravel needed for your landscaping project',
    icon: '🪨',
    category: 'construction',
    keywords: ['gravel', 'landscaping', 'driveway', 'path', 'volume'],
    inputs: [
      { id: 'length', label: 'Length (feet)', defaultValue: 20, type: 'number', min: 0, max: 1000 },
      { id: 'width', label: 'Width (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
      { id: 'depth', label: 'Depth (inches)', defaultValue: 3, type: 'number', min: 0, max: 100 },
    ],
    calculate: (inputs) => {
      const volumeCuFt = inputs.length * inputs.width * (inputs.depth / 12);
      const volumeCuYd = volumeCuFt / 27;
      const tons = volumeCuFt * 0.05; // Approx 100 lb/cu ft for gravel
      
      return [
        { id: 'volume', label: 'Volume', value: `${volumeCuYd.toFixed(2)} cubic yards`, primary: true },
        { id: 'cuft', label: 'Cubic Feet', value: `${volumeCuFt.toFixed(2)} cu ft` },
        { id: 'tons', label: 'Tons', value: `${tons.toFixed(2)} tons` },
      ];
    },
  },

  'mulch-calculator': {
    id: 'mulch-calculator',
    title: 'Mulch Calculator',
    description: 'Calculate how much mulch you need for your garden',
    icon: '🌿',
    category: 'construction',
    keywords: ['mulch', 'garden', 'landscaping', 'coverage', 'bags'],
    inputs: [
      { id: 'area', label: 'Area (square feet)', defaultValue: 100, type: 'number', min: 0, max: 10000 },
      { id: 'depth', label: 'Depth (inches)', defaultValue: 3, type: 'number', min: 0, max: 12 },
    ],
    calculate: (inputs) => {
      const volumeCuFt = inputs.area * (inputs.depth / 12);
      const volumeCuYd = volumeCuFt / 27;
      const bags2cuft = volumeCuFt / 2;
      const bags3cuft = volumeCuFt / 3;
      
      return [
        { id: 'volume', label: 'Volume', value: `${volumeCuYd.toFixed(2)} cubic yards`, primary: true },
        { id: 'cuft', label: 'Cubic Feet', value: `${volumeCuFt.toFixed(2)} cu ft` },
        { id: 'bags2', label: '2 Cu Ft Bags', value: `${Math.ceil(bags2cuft)} bags` },
        { id: 'bags3', label: '3 Cu Ft Bags', value: `${Math.ceil(bags3cuft)} bags` },
      ];
    },
  },

  'tile-calculator': {
    id: 'tile-calculator',
    title: 'Tile Calculator',
    description: 'Calculate the number of tiles needed for your flooring project',
    icon: '🔲',
    category: 'construction',
    keywords: ['tile', 'flooring', 'bathroom', 'kitchen', 'coverage'],
    inputs: [
      { id: 'length', label: 'Room Length (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
      { id: 'width', label: 'Room Width (feet)', defaultValue: 10, type: 'number', min: 0, max: 1000 },
      { id: 'tileLength', label: 'Tile Length (inches)', defaultValue: 12, type: 'number', min: 1, max: 48 },
      { id: 'tileWidth', label: 'Tile Width (inches)', defaultValue: 12, type: 'number', min: 1, max: 48 },
    ],
    calculate: (inputs) => {
      const roomAreaSqFt = inputs.length * inputs.width;
      const tileAreaSqFt = (inputs.tileLength * inputs.tileWidth) / 144;
      const tilesNeeded = roomAreaSqFt / tileAreaSqFt;
      const tilesWithWaste = Math.ceil(tilesNeeded * 1.1); // 10% waste
      
      return [
        { id: 'area', label: 'Room Area', value: `${roomAreaSqFt.toFixed(2)} sq ft`, primary: true },
        { id: 'tiles', label: 'Tiles Needed', value: `${Math.ceil(tilesNeeded)} tiles` },
        { id: 'tilesWaste', label: 'With 10% Waste', value: `${tilesWithWaste} tiles` },
      ];
    },
  },

  'roofing-calculator': {
    id: 'roofing-calculator',
    title: 'Roofing Calculator',
    description: 'Calculate roofing materials needed for your project',
    icon: '🏘️',
    category: 'construction',
    keywords: ['roofing', 'shingles', 'bundles', 'roof area'],
    inputs: [
      { id: 'length', label: 'House Length (feet)', defaultValue: 40, type: 'number', min: 0, max: 1000 },
      { id: 'width', label: 'House Width (feet)', defaultValue: 30, type: 'number', min: 0, max: 1000 },
      { id: 'pitch', label: 'Roof Pitch', defaultValue: '6/12', type: 'select', options: [{ value: '4/12', label: '4/12 (Low)' }, { value: '6/12', label: '6/12 (Medium)' }, { value: '8/12', label: '8/12 (Steep)' }, { value: '10/12', label: '10/12 (Very Steep)' }, { value: '12/12', label: '12/12 (Extreme)' }] },
    ],
    calculate: (inputs) => {
      const footprint = inputs.length * inputs.width;
      const pitchMultipliers: Record<string, number> = { '4/12': 1.054, '6/12': 1.118, '8/12': 1.202, '10/12': 1.302, '12/12': 1.414 };
      const roofArea = footprint * (pitchMultipliers[inputs.pitch] || 1.118);
      const squares = roofArea / 100; // 1 square = 100 sq ft
      const bundles = Math.ceil(squares * 3); // 3 bundles per square
      const nails = bundles * 0.5; // 0.5 lb nails per bundle
      
      return [
        { id: 'area', label: 'Roof Area', value: `${roofArea.toFixed(0)} sq ft`, primary: true },
        { id: 'squares', label: 'Squares', value: `${squares.toFixed(1)} squares` },
        { id: 'bundles', label: 'Shingle Bundles', value: `${bundles} bundles` },
        { id: 'nails', label: 'Roofing Nails', value: `${nails.toFixed(1)} lbs` },
      ];
    },
  },

  'investment-calculator': {
    id: 'investment-calculator',
    title: 'Investment Calculator',
    description: 'Calculate the future value of your investments',
    icon: '📈',
    category: 'finance',
    keywords: ['investment', 'future value', 'returns', 'compound growth', 'portfolio'],
    inputs: [
      { id: 'initial', label: 'Initial Investment', unit: '$', defaultValue: 10000, type: 'number', min: 0, max: 10000000 },
      { id: 'monthly', label: 'Monthly Contribution', unit: '$', defaultValue: 500, type: 'number', min: 0, max: 100000 },
      { id: 'rate', label: 'Annual Return Rate', unit: '%', defaultValue: 7, type: 'number', min: 0, max: 30, step: 0.1 },
      { id: 'years', label: 'Time Period', unit: 'years', defaultValue: 20, type: 'number', min: 1, max: 50 },
    ],
    calculate: (inputs) => {
      const r = inputs.rate / 100 / 12;
      const n = inputs.years * 12;
      
      const futureValue = inputs.initial * Math.pow(1 + r, n) + 
                         inputs.monthly * ((Math.pow(1 + r, n) - 1) / r);
      const totalContributed = inputs.initial + (inputs.monthly * n);
      const totalInterest = futureValue - totalContributed;
      
      return [
        { id: 'futureValue', label: 'Future Value', value: formatters.currency(futureValue), primary: true },
        { id: 'totalContributed', label: 'Total Contributed', value: formatters.currency(totalContributed) },
        { id: 'totalInterest', label: 'Total Interest', value: formatters.currency(totalInterest) },
        { id: 'roi', label: 'Return on Investment', value: formatters.percentage((totalInterest / totalContributed) * 100) },
      ];
    },
  },

  'compound-interest-calculator': {
    id: 'compound-interest-calculator',
    title: 'Compound Interest Calculator',
    description: 'Calculate compound interest earnings over time',
    icon: '💰',
    category: 'finance',
    keywords: ['compound interest', 'savings', 'interest', 'APY', 'growth'],
    inputs: [
      { id: 'principal', label: 'Principal Amount', unit: '$', defaultValue: 10000, type: 'number', min: 0, max: 10000000 },
      { id: 'rate', label: 'Annual Interest Rate', unit: '%', defaultValue: 5, type: 'number', min: 0, max: 30, step: 0.1 },
      { id: 'compounding', label: 'Compounding Frequency', defaultValue: 'monthly', type: 'select', options: [{ value: 'annually', label: 'Annually' }, { value: 'quarterly', label: 'Quarterly' }, { value: 'monthly', label: 'Monthly' }, { value: 'daily', label: 'Daily' }] },
      { id: 'years', label: 'Time Period', unit: 'years', defaultValue: 10, type: 'number', min: 1, max: 50 },
    ],
    calculate: (inputs) => {
      const compoundingPeriods: Record<string, number> = {
        annually: 1, quarterly: 4, monthly: 12, daily: 365
      };
      const n = compoundingPeriods[inputs.compounding] || 12;
      const r = inputs.rate / 100;
      const t = inputs.years;
      
      const amount = inputs.principal * Math.pow(1 + r / n, n * t);
      const interest = amount - inputs.principal;
      
      // APY calculation
      const apy = (Math.pow(1 + r / n, n) - 1) * 100;
      
      return [
        { id: 'amount', label: 'Future Value', value: formatters.currency(amount), primary: true },
        { id: 'interest', label: 'Interest Earned', value: formatters.currency(interest) },
        { id: 'apy', label: 'APY', value: formatters.percentage(apy) },
        { id: 'principal', label: 'Principal', value: formatters.currency(inputs.principal) },
      ];
    },
  },
};

// Helper function for age calculator
function calculateDaysToNextBirthday(birth: Date, now: Date): number {
  const nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBirthday < now) {
    nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
  }
  return Math.floor((nextBirthday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

// Export helper functions
export function getCalculatorConfig(id: string): CalculatorConfig | undefined {
  return calculatorConfigs[id];
}

export function getAllCalculatorConfigs(): CalculatorConfig[] {
  return Object.values(calculatorConfigs);
}

export function getCalculatorsByCategory(category: string): CalculatorConfig[] {
  return Object.values(calculatorConfigs).filter(calc => calc.category === category);
}

export function searchCalculators(query: string): CalculatorConfig[] {
  const lowerQuery = query.toLowerCase().trim();
  if (!lowerQuery) return getAllCalculatorConfigs();

  return getAllCalculatorConfigs().filter(calc => {
    const nameMatch = calc.title.toLowerCase().includes(lowerQuery);
    const descMatch = calc.description.toLowerCase().includes(lowerQuery);
    const keywordMatch = calc.keywords.some(k => k.toLowerCase().includes(lowerQuery));
    return nameMatch || descMatch || keywordMatch;
  });
}

// Import additional calculator configurations
import { additionalCalculatorConfigs } from './additionalCalculatorConfigs';

// Merge additional configs into main registry
Object.assign(calculatorConfigs, additionalCalculatorConfigs);
