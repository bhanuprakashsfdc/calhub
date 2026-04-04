import { useState, useEffect, useMemo } from 'react';
import CalculatorLayout, { ResultItem } from './CalculatorLayout';
import CalculatorInput from './CalculatorInput';
import SchemaMarkup from './SchemaMarkup';
import { calculatorConfigs, getCalculatorConfig } from '../data/calculatorConfig';

interface DynamicCalculatorProps {
  calculatorId: string;
}

/**
 * Dynamic Calculator Component
 * Renders any calculator based on its configuration
 * Eliminates need for individual calculator components for simple calculators
 */
export default function DynamicCalculator({ calculatorId }: DynamicCalculatorProps) {
  const config = useMemo(() => getCalculatorConfig(calculatorId), [calculatorId]);
  
  // Initialize state from config defaults
  const [values, setValues] = useState<Record<string, number | string>>(() => {
    if (!config) return {};
    const initial: Record<string, number | string> = {};
    config.inputs.forEach(input => {
      initial[input.id] = input.defaultValue;
    });
    return initial;
  });

  const [errors, setErrors] = useState<Record<string, string | null>>({});
  const [results, setResults] = useState<ResultItem[]>([]);

  // Validate and calculate when values change
  useEffect(() => {
    if (!config) return;

    // Validate inputs
    const newErrors: Record<string, string | null> = {};
    let hasError = false;

    config.inputs.forEach(input => {
      if (input.validation) {
        const error = input.validation(values[input.id]);
        newErrors[input.id] = error;
        if (error) hasError = true;
      }
    });

    setErrors(newErrors);

    // Calculate results if no errors
    if (!hasError) {
      try {
        // Pre-validate values for common edge cases
        const safeValues = { ...values };
        Object.keys(safeValues).forEach(key => {
          const val = safeValues[key];
          if (typeof val === 'number') {
            // Check for NaN, Infinity, or extremely large numbers
            if (isNaN(val) || !isFinite(val) || Math.abs(val) > 1e15) {
              throw new Error(`Invalid value for ${key}: ${val}`);
            }
          }
        });

        const calculatedResults = config.calculate(safeValues);
        
        // Validate results for edge cases
        const safeResults = calculatedResults.map(r => {
          if (typeof r.value === 'number') {
            if (isNaN(r.value) || !isFinite(r.value)) {
              return { ...r, value: 'Undefined' };
            }
          }
          return r;
        });

        setResults(safeResults.map(r => ({
          label: r.label,
          value: r.value,
          primary: r.primary,
        })));
      } catch (e) {
        console.error('Calculation error:', e);
        setResults([{
          label: 'Error',
          value: 'Calculation error. Please check your inputs.',
          primary: false,
        }]);
      }
    } else {
      setResults([]);
    }
  }, [values, config]);

  const handleInputChange = (inputId: string, value: number | string) => {
    setValues(prev => ({ ...prev, [inputId]: value }));
  };

  if (!config) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="card text-center py-12">
          <div className="text-4xl mb-4">🔧</div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
            Calculator Under Development
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            This calculator is being built. Check back soon!
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SchemaMarkup
        title={config.title}
        description={config.description}
        calculatorType={config.category}
        featureList={config.keywords.map(k => `${k} calculations`)}
      />
      <CalculatorLayout
        title={config.title}
        description={config.description}
        icon={config.icon}
        results={results}
        seoContent={config.seoContent}
      >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {config.inputs.map((input) => (
          <CalculatorInput
            key={input.id}
            id={input.id}
            label={input.label}
            unit={input.unit}
            value={values[input.id]}
            type={input.type as 'number' | 'select' | 'date'}
            min={input.min}
            max={input.max}
            step={input.step}
            placeholder={input.placeholder}
            options={input.options}
            onChange={(value) => handleInputChange(input.id, value)}
            error={errors[input.id]}
          />
        ))}
      </div>
    </CalculatorLayout>
    </>
  );
}

// Export list of calculator IDs that use dynamic renderer
export const dynamicCalculatorIds = Object.keys(calculatorConfigs);