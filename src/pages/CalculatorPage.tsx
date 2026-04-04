import { useParams, Link } from 'react-router-dom';
import { Suspense, lazy } from 'react';
import { calculators } from '../data/calculators';
import DynamicCalculator from '../components/DynamicCalculator';

// Lazy load individual calculator components that have custom implementations
const MortgageCalculator = lazy(() => import('../calculators/finance/MortgageCalculator'));
const LoanCalculator = lazy(() => import('../calculators/finance/LoanCalculator'));
const BMICalculator = lazy(() => import('../calculators/health/BMICalculator'));
const RetirementCalculator = lazy(() => import('../calculators/finance/RetirementCalculator'));
const ScientificCalculator = lazy(() => import('../calculators/math/ScientificCalculator'));
const PercentageCalculator = lazy(() => import('../calculators/math/PercentageCalculator'));
const AgeCalculator = lazy(() => import('../calculators/time/AgeCalculator'));
const CompoundInterestCalculator = lazy(() => import('../calculators/finance/CompoundInterestCalculator'));
const IncomeTaxCalculator = lazy(() => import('../calculators/finance/IncomeTaxCalculator'));
const BodyFatCalculator = lazy(() => import('../calculators/health/BodyFatCalculator'));
const BMRCalculator = lazy(() => import('../calculators/health/BMRCalculator'));
const EMICalculator = lazy(() => import('../calculators/finance/EMICalculator'));
const TipCalculator = lazy(() => import('../calculators/finance/TipCalculator'));
const DiscountCalculator = lazy(() => import('../calculators/finance/DiscountCalculator'));
const SalesTaxCalculator = lazy(() => import('../calculators/finance/SalesTaxCalculator'));

// List of calculator IDs that have custom component implementations
const customCalculatorIds = new Set([
  'mortgage-calculator',
  'loan-calculator',
  'bmi-calculator',
  'retirement-calculator',
  'scientific-calculator',
  'percentage-calculator',
  'age-calculator',
  'compound-interest-calculator',
  'income-tax-calculator',
  'body-fat-calculator',
  'bmr-calculator',
  'emi-calculator',
  'tip-calculator',
  'discount-calculator',
  'sales-tax-calculator',
]);

// Map calculator IDs to their lazy-loaded components
const calculatorComponentMap: Record<string, React.LazyExoticComponent<() => JSX.Element>> = {
  'mortgage-calculator': MortgageCalculator,
  'loan-calculator': LoanCalculator,
  'bmi-calculator': BMICalculator,
  'retirement-calculator': RetirementCalculator,
  'scientific-calculator': ScientificCalculator,
  'percentage-calculator': PercentageCalculator,
  'age-calculator': AgeCalculator,
  'compound-interest-calculator': CompoundInterestCalculator,
  'income-tax-calculator': IncomeTaxCalculator,
  'body-fat-calculator': BodyFatCalculator,
  'bmr-calculator': BMRCalculator,
  'emi-calculator': EMICalculator,
  'tip-calculator': TipCalculator,
  'discount-calculator': DiscountCalculator,
  'sales-tax-calculator': SalesTaxCalculator,
};

// Loading fallback component
function CalculatorLoadingFallback() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="card animate-pulse">
        <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
              <div className="h-10 bg-gray-200 dark:bg-gray-700 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CalculatorPage() {
  const { category, name } = useParams<{ category: string; name: string }>();
  
  // Strip .html extension if present (for SEO-friendly URLs)
  const cleanName = name?.endsWith('.html') ? name.slice(0, -5) : name;
  const cleanCategory = category?.endsWith('.html') ? category.slice(0, -5) : category;
  
  // Find calculator by path
  const calculator = calculators.find(c => c.path === `/calculator/${cleanCategory}/${cleanName}`);
  
  if (!calculator) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center">
          <div className="text-6xl mb-6">🔍</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Calculator Not Found
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
            The calculator you're looking for doesn't exist or has been moved. 
            Please check the URL or browse our calculator categories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
            >
              ← Back to Home
            </Link>
            <Link
              to="/calculator/finance"
              className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Browse Calculators
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Check if it has a custom component implementation
  if (customCalculatorIds.has(calculator.id)) {
    const CustomComponent = calculatorComponentMap[calculator.id];
    if (CustomComponent) {
      return (
        <Suspense fallback={<CalculatorLoadingFallback />}>
          <CustomComponent />
        </Suspense>
      );
    }
  }

  // Use dynamic calculator renderer for all other calculators
  // This eliminates "Coming Soon" pages by using the centralized config
  return (
    <Suspense fallback={<CalculatorLoadingFallback />}>
      <DynamicCalculator calculatorId={calculator.id} />
    </Suspense>
  );
}