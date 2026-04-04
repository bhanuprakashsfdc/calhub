const fs = require('fs');
const path = require('path');

// Read calculators.ts to get all calculator definitions
const calculatorsPath = path.join(__dirname, '../src/data/calculators.ts');
const configPath = path.join(__dirname, '../src/data/calculatorConfig.ts');

const calculatorsContent = fs.readFileSync(calculatorsPath, 'utf8');

// Extract calculator definitions using regex
const calculatorRegex = /\{\s*id:\s*'([^']+)',\s*name:\s*'([^']+)',\s*description:\s*'([^']+)',\s*category:\s*'([^']+)',\s*icon:\s*'([^']+)',\s*keywords:\s*\[([^\]]+)\]/g;

const calculators = [];
let match;
while ((match = calculatorRegex.exec(calculatorsContent)) !== null) {
  calculators.push({
    id: match[1],
    name: match[2],
    description: match[3],
    category: match[4],
    icon: match[5],
    keywords: match[6].split(',').map(k => k.trim().replace(/'/g, ''))
  });
}

console.log(`Found ${calculators.length} calculators`);

// Read existing configs to find which ones already exist
const configContent = fs.readFileSync(configPath, 'utf8');
const existingConfigRegex = /^\s+'([^']+)':\s*\{/gm;
const existingConfigs = new Set();
let configMatch;
while ((configMatch = existingConfigRegex.exec(configContent)) !== null) {
  existingConfigs.add(configMatch[1]);
}

console.log(`Found ${existingConfigs.size} existing configurations`);

// Find missing configs
const missingConfigs = calculators.filter(c => !existingConfigs.has(c.id));
console.log(`Missing configurations: ${missingConfigs.length}`);

// Generate missing configurations
const generatedConfigs = missingConfigs.map(calc => {
  // Generate basic input fields based on calculator type
  const inputs = generateInputsForCalculator(calc);
  
  return `  '${calc.id}': {
    id: '${calc.id}',
    title: '${calc.name}',
    description: '${calc.description}',
    icon: '${calc.icon}',
    category: '${calc.category}',
    keywords: [${calc.keywords.map(k => `'${k}'`).join(', ')}],
    inputs: [
${inputs.map(i => `      ${i}`).join(',\n')}
    ],
    calculate: (values) => {
      // TODO: Implement calculation logic for ${calc.name}
      return [{
        label: 'Result',
        value: 0,
        primary: true,
      }];
    },
  },`;
});

console.log('\n=== Generated Configurations ===\n');
console.log(generatedConfigs.join('\n\n'));

// Function to generate basic inputs based on calculator type
function generateInputsForCalculator(calc) {
  const inputs = [];
  
  // Add generic inputs based on common patterns
  if (calc.category === 'finance') {
    inputs.push(`{ id: 'amount', label: 'Amount', type: 'number', defaultValue: 10000, min: 0, step: 100, unit: '$' }`);
    inputs.push(`{ id: 'rate', label: 'Rate', type: 'number', defaultValue: 5, min: 0, max: 100, step: 0.1, unit: '%' }`);
    inputs.push(`{ id: 'period', label: 'Period', type: 'number', defaultValue: 12, min: 1, step: 1, unit: 'months' }`);
  } else if (calc.category === 'health') {
    inputs.push(`{ id: 'weight', label: 'Weight', type: 'number', defaultValue: 70, min: 0, step: 0.1, unit: 'kg' }`);
    inputs.push(`{ id: 'height', label: 'Height', type: 'number', defaultValue: 170, min: 0, step: 1, unit: 'cm' }`);
    inputs.push(`{ id: 'age', label: 'Age', type: 'number', defaultValue: 30, min: 1, max: 120, step: 1, unit: 'years' }`);
  } else if (calc.category === 'math') {
    inputs.push(`{ id: 'value1', label: 'Value 1', type: 'number', defaultValue: 100, step: 1 }`);
    inputs.push(`{ id: 'value2', label: 'Value 2', type: 'number', defaultValue: 50, step: 1 }`);
  } else if (calc.category === 'conversion') {
    inputs.push(`{ id: 'value', label: 'Value', type: 'number', defaultValue: 1, step: 1 }`);
    inputs.push(`{ id: 'fromUnit', label: 'From Unit', type: 'select', defaultValue: 'meter', options: [{ value: 'meter', label: 'Meter' }, { value: 'foot', label: 'Foot' }, { value: 'inch', label: 'Inch' }] }`);
    inputs.push(`{ id: 'toUnit', label: 'To Unit', type: 'select', defaultValue: 'foot', options: [{ value: 'meter', label: 'Meter' }, { value: 'foot', label: 'Foot' }, { value: 'inch', label: 'Inch' }] }`);
  } else {
    inputs.push(`{ id: 'input1', label: 'Input 1', type: 'number', defaultValue: 10, step: 1 }`);
    inputs.push(`{ id: 'input2', label: 'Input 2', type: 'number', defaultValue: 5, step: 1 }`);
  }
  
  return inputs;
}