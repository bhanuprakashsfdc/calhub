import { useState, useEffect } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

interface Result {
  password: string;
  strength: string;
  entropy: number;
  crackTime: string;
}

export default function PasswordGeneratorCalculator() {
  const [length, setLength] = useState(16);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    let chars = '';
    if (includeUppercase) chars += uppercase;
    if (includeLowercase) chars += lowercase;
    if (includeNumbers) chars += numbers;
    if (includeSymbols) chars += symbols;

    if (chars.length === 0) {
      setResult(null);
      return;
    }

    // Generate password
    let password = '';
    const array = new Uint32Array(length);
    crypto.getRandomValues(array);
    for (let i = 0; i < length; i++) {
      password += chars[array[i] % chars.length];
    }

    // Calculate entropy
    const entropy = length * Math.log2(chars.length);
    
    // Determine strength
    let strength = '';
    if (entropy < 28) strength = 'Very Weak';
    else if (entropy < 36) strength = 'Weak';
    else if (entropy < 60) strength = 'Fair';
    else if (entropy < 80) strength = 'Strong';
    else if (entropy < 128) strength = 'Very Strong';
    else strength = 'Extremely Strong';

    // Estimate crack time
    const guessesPerSecond = 1e10; // 10 billion guesses/sec
    const seconds = Math.pow(2, entropy) / guessesPerSecond;
    let crackTime = '';
    if (seconds < 1) crackTime = 'Instantly';
    else if (seconds < 60) crackTime = `${Math.round(seconds)} seconds`;
    else if (seconds < 3600) crackTime = `${Math.round(seconds / 60)} minutes`;
    else if (seconds < 86400) crackTime = `${Math.round(seconds / 3600)} hours`;
    else if (seconds < 31536000) crackTime = `${Math.round(seconds / 86400)} days`;
    else crackTime = `${(seconds / 31536000).toFixed(0)} years`;

    setResult({ password, strength, entropy: Math.round(entropy), crackTime });
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  return (
    <CalculatorLayout
      title="Password Generator"
      description="Generate secure random passwords with customizable options."
      icon="🔐"
      results={result ? [
        { label: 'Generated Password', value: result.password, primary: true },
        { label: 'Strength', value: result.strength },
        { label: 'Entropy', value: `${result.entropy} bits` },
        { label: 'Est. Crack Time', value: result.crackTime },
      ] : []}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Password Length: {length}</label>
          <input
            type="range"
            className="input-field w-full"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            min="4"
            max="128"
          />
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="uppercase"
            checked={includeUppercase}
            onChange={(e) => setIncludeUppercase(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="uppercase" className="label">Include Uppercase (A-Z)</label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="lowercase"
            checked={includeLowercase}
            onChange={(e) => setIncludeLowercase(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="lowercase" className="label">Include Lowercase (a-z)</label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="numbers"
            checked={includeNumbers}
            onChange={(e) => setIncludeNumbers(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="numbers" className="label">Include Numbers (0-9)</label>
        </div>
        <div className="flex items-center">
          <input
            type="checkbox"
            id="symbols"
            checked={includeSymbols}
            onChange={(e) => setIncludeSymbols(e.target.checked)}
            className="mr-2"
          />
          <label htmlFor="symbols" className="label">Include Symbols (!@#$...)</label>
        </div>
      </div>
    </CalculatorLayout>
  );
}