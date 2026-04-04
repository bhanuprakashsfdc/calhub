const fs = require('fs');
const path = require('path');

// Read calculators data
const dataContent = fs.readFileSync('src/data/calculators.ts', 'utf-8');
const calculatorsMatch = dataContent.match(/export const calculators: Calculator\[\] = \[([\s\S]*?)\];/);
if (!calculatorsMatch) { console.log('Could not parse calculators'); process.exit(1); }

// Parse calculator entries
const calcEntries = [];
const lines = calculatorsMatch[1].split('\n');
let currentCalc = null;

lines.forEach(line => {
  const idMatch = line.match(/id:\s*['"]([^'"]+)['"]/);
  const nameMatch = line.match(/name:\s*['"]([^'"]+)['"]/);
  const categoryMatch = line.match(/category:\s*['"]([^'"]+)['"]/);
  
  if (idMatch) {
    if (currentCalc) calcEntries.push(currentCalc);
    currentCalc = { id: idMatch[1], name: nameMatch ? nameMatch[1] : '', category: categoryMatch ? categoryMatch[1] : '' };
  } else if (nameMatch && currentCalc) {
    currentCalc.name = nameMatch[1];
  } else if (categoryMatch && currentCalc) {
    currentCalc.category = categoryMatch[1];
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

// Categorize
const categories = {};
const notImplemented = [];

calcEntries.forEach(calc => {
  if (!categories[calc.category]) categories[calc.category] = [];
  if (!implemented.has(calc.id)) {
    notImplemented.push(calc);
    categories[calc.category].push(calc);
  }
});

// Print report
console.log('='.repeat(70));
console.log('  CALCULATORS NOT YET IMPLEMENTED (Showing "Coming Soon")');
console.log('='.repeat(70));
console.log('');

const categoryNames = {
  finance: '💰 Finance',
  health: '🏥 Health & Fitness', 
  math: '📐 Math',
  time: '📅 Time & Date',
  conversion: '🔄 Conversion',
  construction: '🏗️ Construction',
  science: '🔬 Science & Engineering',
  statistics: '📊 Statistics',
  other: '🔧 Other'
};

Object.entries(categories).forEach(([cat, calcs]) => {
  if (calcs.length > 0) {
    console.log(`${categoryNames[cat] || cat} (${calcs.length} calculators):`);
    calcs.forEach(c => console.log(`  - [ ] ${c.name} (${c.id})`));
    console.log('');
  }
});

console.log('='.repeat(70));
console.log(`TOTAL NOT IMPLEMENTED: ${notImplemented.length} calculators`);
console.log(`TOTAL IMPLEMENTED: ${calcEntries.length - notImplemented.length} calculators`);
console.log(`TOTAL IN DATA FILE: ${calcEntries.length} calculators`);
console.log('='.repeat(70));