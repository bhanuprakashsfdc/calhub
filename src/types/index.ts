export interface Calculator {
  id: string;
  name: string;
  description: string;
  category: CalculatorCategory;
  icon: string;
  keywords: string[];
  path: string;
}

export type CalculatorCategory = 'finance' | 'health' | 'math' | 'time' | 'conversion' | 'construction' | 'science' | 'statistics' | 'other';

export interface Category {
  id: CalculatorCategory;
  name: string;
  description: string;
  icon: string;
  color: string;
}

export interface CalculatorResult {
  [key: string]: number | string;
}

export interface CalculatorProps {
  onResult?: (result: CalculatorResult) => void;
}