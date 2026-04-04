import { ReactNode } from 'react';

export interface ResultItem {
  label: string;
  value: string | number;
  primary?: boolean;
}

interface CalculatorLayoutProps {
  title: string;
  description: string;
  icon: string;
  children: ReactNode;
  results?: ResultItem[];
  seoContent?: string;
}

export default function CalculatorLayout({
  title,
  description,
  icon,
  children,
  results,
  seoContent,
}: CalculatorLayoutProps) {
  const hasResults = results && results.length > 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-2xl">{icon}</span>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            {title}
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl">
          {description}
        </p>
      </div>

      {/* Calculator Area */}
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        {/* Inputs */}
        <div className="card">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
            Input Values
          </h2>
          <div className="space-y-4">
            {children}
          </div>
        </div>

        {/* Results */}
        <div className="result-panel">
          <h2 className="text-sm font-semibold text-gray-400 mb-4 uppercase tracking-wide">
            Results
          </h2>
          {hasResults ? (
            <ResultDisplay results={results} />
          ) : (
            <ResultPlaceholder />
          )}
        </div>
      </div>

      {/* SEO Content */}
      {seoContent && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            About {title}
          </h2>
          <div 
            className="text-gray-600 dark:text-gray-400 prose dark:prose-invert max-w-none text-sm"
            dangerouslySetInnerHTML={{ __html: seoContent }}
          />
        </div>
      )}
    </div>
  );
}

function ResultDisplay({ results }: { results: ResultItem[] }) {
  const primaryResult = results.find(r => r.primary) || results[0];
  const otherResults = results.filter(r => r !== primaryResult);

  return (
    <div className="space-y-4">
      {/* Primary Result */}
      <div className="text-center py-4 border-b border-gray-700">
        <div className="text-sm text-gray-400 mb-2">{primaryResult.label}</div>
        <div className="text-4xl md:text-5xl font-bold text-white">
          {primaryResult.value}
        </div>
      </div>

      {/* Other Results */}
      {otherResults.length > 0 && (
        <div className="grid grid-cols-2 gap-3">
          {otherResults.map((result, index) => (
            <div key={index} className="bg-gray-800/50 rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">{result.label}</div>
              <div className="text-lg font-semibold text-white">{result.value}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ResultPlaceholder() {
  return (
    <div className="text-center py-8">
      <div className="text-sm text-gray-500 mb-2">Result</div>
      <div className="text-4xl font-bold text-white mb-2">
        —
      </div>
      <div className="text-gray-500 text-sm">
        Enter values to see results
      </div>
    </div>
  );
}
