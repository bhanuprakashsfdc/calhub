import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ConfidenceIntervalCalculator() {
  const [sampleMean, setSampleMean] = useState<number>(100);
  const [stdDev, setStdDev] = useState<number>(15);
  const [sampleSize, setSampleSize] = useState<number>(100);
  const [confidenceLevel, setConfidenceLevel] = useState<number>(95);
  const [knownPopulation, setKnownPopulation] = useState<boolean>(false);

  const result = useMemo(() => {
    if (sampleSize < 2 || stdDev <= 0) return null;

    // Z-values for common confidence levels
    const zValues: Record<number, number> = {
      90: 1.645,
      95: 1.96,
      99: 2.576,
      80: 1.282,
      85: 1.440,
      98: 2.326,
    };

    // T-values approximation for small samples (using z for large samples)
    const tValues: Record<number, Record<number, number>> = {
      90: { 10: 1.812, 20: 1.729, 30: 1.697, 60: 1.671, 120: 1.658 },
      95: { 10: 2.228, 20: 2.086, 30: 2.042, 60: 2.000, 120: 1.980 },
      99: { 10: 3.169, 20: 2.845, 30: 2.750, 60: 2.660, 120: 2.617 },
    };

    const z = zValues[confidenceLevel] || 1.96;
    const df = sampleSize - 1;
    
    // Use t-distribution for small samples when population std dev is unknown
    let criticalValue = z;
    if (!knownPopulation && sampleSize < 30) {
      const tTable = tValues[confidenceLevel];
      if (tTable) {
        const closestDf = Object.keys(tTable).map(Number).sort((a, b) => a - b);
        for (const dfValue of closestDf) {
          if (df <= dfValue) {
            criticalValue = tTable[dfValue];
            break;
          }
        }
      }
    }

    const standardError = stdDev / Math.sqrt(sampleSize);
    const marginOfError = criticalValue * standardError;
    const lowerBound = sampleMean - marginOfError;
    const upperBound = sampleMean + marginOfError;

    return {
      criticalValue,
      standardError,
      marginOfError,
      lowerBound,
      upperBound,
      z,
    };
  }, [sampleMean, stdDev, sampleSize, confidenceLevel, knownPopulation]);

  return (
    <CalculatorLayout
      title="Confidence Interval Calculator"
      description="Calculate the confidence interval for a population mean"
      icon="🎯"
      results={result ? [
        { label: `${confidenceLevel}% CI`, value: `[${result.lowerBound.toFixed(4)}, ${result.upperBound.toFixed(4)}]`, primary: true },
        { label: 'Margin of Error', value: `±${result.marginOfError.toFixed(4)}` },
        { label: 'Standard Error', value: result.standardError.toFixed(4) },
        { label: 'Critical Value', value: result.criticalValue.toFixed(4) },
      ] : []}
    >
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="label">Sample Mean (x̄)</label><input type="number" value={sampleMean} onChange={(e) => setSampleMean(Number(e.target.value))} className="input-field" placeholder="100" step="0.01" /></div>
        <div><label className="label">Std Deviation (s)</label><input type="number" value={stdDev} onChange={(e) => setStdDev(Math.max(0.001, Number(e.target.value)))} className="input-field" placeholder="15" min="0.001" step="0.01" /></div>
        <div><label className="label">Sample Size (n)</label><input type="number" value={sampleSize} onChange={(e) => setSampleSize(Math.max(2, Number(e.target.value)))} className="input-field" placeholder="100" min="2" /></div>
        <div><label className="label">Confidence Level</label><select value={confidenceLevel} onChange={(e) => setConfidenceLevel(Number(e.target.value))} className="input-field"><option value="80">80%</option><option value="85">85%</option><option value="90">90%</option><option value="95">95%</option><option value="98">98%</option><option value="99">99%</option></select></div>
      </div>

      <div className="mt-4">
        <label className="flex items-center"><input type="checkbox" checked={knownPopulation} onChange={(e) => setKnownPopulation(e.target.checked)} className="mr-2" />Population standard deviation is known (use z-distribution)</label>
      </div>

      {result && (
        <>
          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Confidence Interval Results</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Lower Bound</div><div className="text-xl font-bold">{result.lowerBound.toFixed(4)}</div></div>
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Sample Mean</div><div className="text-xl font-bold text-blue-600 dark:text-blue-400">{sampleMean}</div></div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Upper Bound</div><div className="text-xl font-bold text-green-600 dark:text-green-400">{result.upperBound.toFixed(4)}</div></div>
              <div className="bg-orange-50 dark:bg-orange-900/20 rounded-lg p-4 text-center"><div className="text-sm text-gray-500 mb-1">Margin of Error</div><div className="text-xl font-bold text-orange-600 dark:text-orange-400">±{result.marginOfError.toFixed(4)}</div></div>
            </div>
          </div>

          <div className="mt-6 card">
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">Visual Representation</h3>
            <div className="relative h-24 bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden flex items-center px-8">
              <div className="absolute left-8 right-8 h-2 bg-gray-300 dark:bg-gray-600 rounded-full" />
              <div 
                className="absolute h-2 bg-blue-500 rounded-full"
                style={{ 
                  left: `${8 + ((result.lowerBound - (sampleMean - 3 * result.marginOfError)) / (6 * result.marginOfError)) * 84}%`,
                  right: `${8 + ((sampleMean + 3 * result.marginOfError - result.upperBound) / (6 * result.marginOfError)) * 84}%`
                }}
              />
              <div 
                className="absolute w-4 h-4 bg-green-500 rounded-full transform -translate-y-1/2"
                style={{ left: `50%`, top: '50%' }}
              />
              <div className="absolute text-xs text-gray-500" style={{ left: `${8 + 0}%`, bottom: '4px' }}>{result.lowerBound.toFixed(2)}</div>
              <div className="absolute text-xs text-gray-500" style={{ right: `${8}%`, bottom: '4px' }}>{result.upperBound.toFixed(2)}</div>
            </div>
          </div>

          <div className="mt-6 card bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
            <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">💡 Interpretation</h3>
            <p className="text-sm text-blue-800 dark:text-blue-200">
              We are <strong>{confidenceLevel}% confident</strong> that the true population mean lies between <strong>{result.lowerBound.toFixed(4)}</strong> and <strong>{result.upperBound.toFixed(4)}</strong>. The margin of error is <strong>±{result.marginOfError.toFixed(4)}</strong>.
            </p>
          </div>
        </>
      )}
    </CalculatorLayout>
  );
}