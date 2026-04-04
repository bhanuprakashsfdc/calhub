import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  total: number;
  rolls: number[];
  min: number;
  max: number;
  average: number;
}

export default function DiceRollerCalculator() {
  const [numDice, setNumDice] = useState(2);
  const [numSides, setNumSides] = useState(6);
  const [modifier, setModifier] = useState(0);
  const [result, setResult] = useState<Result | null>(null);
  // rollCount is used to track roll history

  const rollDice = () => {
    const rolls: number[] = [];
    for (let i = 0; i < numDice; i++) {
      rolls.push(Math.floor(Math.random() * numSides) + 1);
    }
    
    const total = rolls.reduce((a, b) => a + b, 0) + modifier;
    
    setResult({
      total,
      rolls,
      min: numDice * 1 + modifier,
      max: numDice * numSides + modifier,
      average: (numDice * (numSides + 1)) / 2 + modifier
    });
    
    // rollCount incremented for tracking
  };

  useEffect(() => {
    rollDice();
  }, [numDice, numSides, modifier]);

  return (
    <CalculatorLayout
      title="Dice Roller"
      description="Roll any number of dice with any number of sides. Perfect for D&D and other tabletop games."
      icon="🎲"
      results={result ? [
        { label: 'Total', value: `${result.total}`, primary: true },
        { label: 'Rolls', value: `[${result.rolls.join(', ')}]${modifier !== 0 ? ` ${modifier > 0 ? '+' : ''}${modifier}` : ''}` },
        { label: 'Range', value: `${result.min} - ${result.max}` },
        { label: 'Average', value: result.average.toFixed(1) },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="label">Number of Dice</label>
          <input
            type="number"
            className="input-field"
            value={numDice}
            onChange={(e) => setNumDice(Number(e.target.value))}
            min="1"
            max="10"
          />
        </div>
        <div>
          <label className="label">Sides per Die</label>
          <select
            className="input-field"
            value={numSides}
            onChange={(e) => setNumSides(Number(e.target.value))}
          >
            <option value="4">D4</option>
            <option value="6">D6</option>
            <option value="8">D8</option>
            <option value="10">D10</option>
            <option value="12">D12</option>
            <option value="20">D20</option>
            <option value="100">D100</option>
          </select>
        </div>
        <div>
          <label className="label">Modifier</label>
          <input
            type="number"
            className="input-field"
            value={modifier}
            onChange={(e) => setModifier(Number(e.target.value))}
          />
        </div>
      </div>
      
      <div className="mt-6">
        <button
          type="button"
          onClick={rollDice}
          className="btn btn-primary w-full py-3 text-lg"
        >
          🎲 Roll Again!
        </button>
      </div>
      
      {result && result.rolls.length > 0 && (
        <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
          <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Individual Rolls:</h4>
          <div className="flex flex-wrap gap-2">
            {result.rolls.map((roll, index) => (
              <span
                key={index}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 font-bold"
              >
                {roll}
              </span>
            ))}
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}