const fs = require('fs');
const path = require('path');

// Read the calculators data to get all calculator definitions
const dataContent = fs.readFileSync('src/data/calculators.ts', 'utf-8');
const calculatorsMatch = dataContent.match(/export const calculators: Calculator\[\] = \[([\s\S]*?)\];/);

if (!calculatorsMatch) {
  console.log('Could not parse calculators');
  process.exit(1);
}

// Parse calculator entries
const calcEntries = [];
const lines = calculatorsMatch[1].split('\n');
let currentCalc = null;

lines.forEach(line => {
  const idMatch = line.match(/id:\s*['"]([^'"]+)['"]/);
  const nameMatch = line.match(/name:\s*['"]([^'"]+)['"]/);
  const categoryMatch = line.match(/category:\s*['"]([^'"]+)['"]/);
  const descMatch = line.match(/description:\s*['"]([^'"]+)['"]/);
  
  if (idMatch) {
    if (currentCalc) calcEntries.push(currentCalc);
    currentCalc = { 
      id: idMatch[1], 
      name: nameMatch ? nameMatch[1] : '', 
      category: categoryMatch ? categoryMatch[1] : '',
      description: descMatch ? descMatch[1] : ''
    };
  } else if (nameMatch && currentCalc) {
    currentCalc.name = nameMatch[1];
  } else if (categoryMatch && currentCalc) {
    currentCalc.category = categoryMatch[1];
  } else if (descMatch && currentCalc) {
    currentCalc.description = descMatch[1];
  }
});
if (currentCalc) calcEntries.push(currentCalc);

// Get implemented calculators from registry
const pageContent = fs.readFileSync('src/pages/CalculatorPage.tsx', 'utf-8');
const selfContainedMatch = pageContent.match(/const selfContainedComponents: Record<string, React\.ComponentType> = \{([\s\S]*?)\};/);
const wrappedMatch = pageContent.match(/const wrappedComponents: Record<string, React\.ComponentType> = \{([\s\S]*?)\};/);

const implemented = new Set();

if (selfContainedMatch) {
  const ids = selfContainedMatch[1].match(/'([^']+)':/g);
  if (ids) ids.forEach(id => implemented.add(id.replace(/[':]/g, '')));
}
if (wrappedMatch) {
  const ids = wrappedMatch[1].match(/'([^']+)':/g);
  if (ids) ids.forEach(id => implemented.add(id.replace(/[':]/g, '')));
}

// Get missing calculators
const missing = calcEntries.filter(c => !implemented.has(c.id));

console.log(`Found ${missing.length} missing calculators to implement`);

// Category to directory mapping
const categoryDir = {
  finance: 'finance',
  health: 'health',
  math: 'math',
  time: 'time',
  conversion: 'conversion',
  construction: 'construction',
  science: 'science',
  statistics: 'statistics',
  other: 'other'
};

// Icon mapping
const categoryIcons = {
  finance: '💰',
  health: '🏥',
  math: '📐',
  time: '📅',
  conversion: '🔄',
  construction: '🏗️',
  science: '🔬',
  statistics: '📊',
  other: '🔧'
};

// Generate a basic calculator component
function generateCalculator(calc) {
  const dir = categoryDir[calc.category] || 'finance';
  const componentName = calc.name.replace(/[^a-zA-Z0-9]/g, '').replace(/(\d+)/g, '_$1') + 'Calculator';
  const filePath = `src/calculators/${dir}/${componentName}.tsx`;
  
  const icon = categoryIcons[calc.category] || '🧮';
  
  const content = `import { useState, useMemo } from 'react';
import CalculatorLayout from '../../components/CalculatorLayout';

export default function ${componentName}() {
  const [value1, setValue1] = useState<number>(0);
  const [value2, setValue2] = useState<number>(0);

  const result = useMemo(() => {
    // TODO: Implement ${calc.name} calculation logic
    const calculated = value1 + value2;
    return { calculated };
  }, [value1, value2]);

  return (
    <CalculatorLayout
      title="${calc.name}"
      description="${calc.description || 'Calculate ' + calc.name.toLowerCase()}"
      icon="${icon}"
      results={[
        { label: 'Result', value: result.calculated.toFixed(2), primary: true },
      ]}
    >
      <div className="grid grid-cols-2 gap-4">
        <div><label className="label">Value 1</label><input type="number" value={value1} onChange={(e) => setValue1(Number(e.target.value))} className="input-field" placeholder="0" /></div>
        <div><label className="label">Value 2</label><input type="number" value={value2} onChange={(e) => setValue2(Number(e.target.value))} className="input-field" placeholder="0" /></div>
      </div>
    </CalculatorLayout>
  );
}
`;

  return { filePath, content, componentName };
}

// Generate all missing calculators
const generated = [];
missing.forEach(calc => {
  const { filePath, content, componentName } = generateCalculator(calc);
  
  // Check if file already exists
  if (fs.existsSync(filePath)) {
    console.log(`⚠️  ${calc.name} - file already exists: ${filePath}`);
    return;
  }
  
  fs.writeFileSync(filePath, content);
  generated.push({ ...calc, filePath, componentName });
  console.log(`✅ ${calc.name} (${calc.category})`);
});

console.log(`\nGenerated ${generated.length} calculator files`);

// Update CalculatorPage.tsx
let pageContent2 = fs.readFileSync('src/pages/CalculatorPage.tsx', 'utf-8');

// Add imports
const importLines = generated.map(g => `import ${g.componentName} from '../calculators/${categoryDir[g.category]}/${g.componentName}.tsx';`).join('\n');

// Find the last import line before the wrappedComponents
const lastImportMatch = pageContent2.match(/import .* from '.*';\n(?!import)/);
if (lastImportMatch) {
  pageContent2 = pageContent2.replace(lastImportMatch[0], lastImportMatch[0] + '\n' + importLines);
}

// Add to selfContainedComponents
const closingBrace = "};\n\nexport default function CalculatorPage()";
const componentEntries = generated.map(g => `  '${g.id}': ${g.componentName},`).join('\n');
pageContent2 = pageContent2.replace(closingBrace, componentEntries + '\n' + closingBrace);

fs.writeFileSync('src/pages/CalculatorPage.tsx', pageContent2);
console.log('\n✅ Updated CalculatorPage.tsx with new imports and registry entries');

console.log('\n🎉 All calculators generated! Run "npm run build" to verify.');