#!/usr/bin/env node

/**
 * Calculator Scanner Script
 * 
 * This script scans the src/calculators directory and compares it with
 * the calculators.md tracking file to ensure they are in sync.
 * 
 * Usage: node scripts/scan-calculators.js
 */

const fs = require('fs');
const path = require('path');

// Paths
const CALCULATORS_DIR = path.join(__dirname, '..', 'src', 'calculators');
const TRACKING_FILE = path.join(__dirname, '..', 'calculators.md');
const DATA_FILE = path.join(__dirname, '..', 'src', 'data', 'calculators.ts');

// Category mapping
const categoryNames = {
  finance: '💰 Finance',
  health: '🏥 Health & Fitness',
  math: '📐 Math',
  time: '📅 Time & Date',
  conversion: '🔄 Conversion',
  construction: '🏗️ Construction',
  science: '🔬 Science & Engineering',
  statistics: '📊 Statistics',
  other: '🧮 Other',
};

/**
 * Convert PascalCase or camelCase to kebab-case
 * Handles special cases like BMI -> bmi
 */
function toKebabCase(str) {
  // Handle common acronyms
  const acronyms = {
    'BMI': 'bmi',
    'BMR': 'bmr',
    'EMI': 'emi',
    'IRA': 'ira',
    'RMD': 'rmd',
    'VAT': 'vat',
    'CD': 'cd',
    'ROI': 'roi',
    'IRR': 'irr',
    'APR': 'apr',
    'FHA': 'fha',
    'VA': 'va',
    'HELOC': 'heloc',
    'TDEE': 'tdee',
    'GFR': 'gfr',
    'BAC': 'bac',
    'GPA': 'gpa',
    'IP': 'ip',
    'BTU': 'btu',
    'GDP': 'gdp',
  };

  let result = str;
  // Replace acronyms with their lowercase versions
  for (const [acronym, lowercase] of Object.entries(acronyms)) {
    result = result.replace(new RegExp(acronym, 'g'), lowercase);
  }

  return result
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase();
}

/**
 * Scan the calculators directory to find all implemented calculators
 */
function scanImplementedCalculators() {
  const implemented = new Map();
  
  if (!fs.existsSync(CALCULATORS_DIR)) {
    console.error('Calculators directory not found:', CALCULATORS_DIR);
    return implemented;
  }

  const categories = fs.readdirSync(CALCULATORS_DIR);
  
  for (const category of categories) {
    const categoryPath = path.join(CALCULATORS_DIR, category);
    if (!fs.statSync(categoryPath).isDirectory()) continue;
    
    const files = fs.readdirSync(categoryPath);
    for (const file of files) {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        // Extract calculator name from filename and convert to kebab-case
        const fileName = file.replace(/\.(tsx|ts)$/, '');
        const kebabName = toKebabCase(fileName);
        
        // Store both the original name and kebab-case name
        implemented.set(kebabName, {
          category,
          file: path.join(category, file),
          name: fileName,
        });
        
        // Also store with the original name for lookup
        implemented.set(fileName.toLowerCase(), {
          category,
          file: path.join(category, file),
          name: fileName,
        });
      }
    }
  }
  
  return implemented;
}

/**
 * Parse the calculators.ts file to get all planned calculators
 */
function parsePlannedCalculators() {
  const content = fs.readFileSync(DATA_FILE, 'utf-8');
  const calculators = [];
  
  // Find all calculator objects in the array
  // Match each calculator block: { id: '...', name: '...', description: '...', category: '...', ... }
  const calculatorBlocks = content.match(/\{\s*id:\s*['"]([^'"]+)['"][\s\S]*?name:\s*['"]([^'"]+)['"][\s\S]*?category:\s*['"]([^'"]+)['"][\s\S]*?\},?/g);
  
  if (calculatorBlocks) {
    for (const block of calculatorBlocks) {
      const idMatch = block.match(/id:\s*['"]([^'"]+)['"]/);
      const nameMatch = block.match(/name:\s*['"]([^'"]+)['"]/);
      const categoryMatch = block.match(/category:\s*['"]([^'"]+)['"]/);
      
      if (idMatch && nameMatch && categoryMatch) {
        calculators.push({
          id: idMatch[1],
          name: nameMatch[1],
          category: categoryMatch[1],
        });
      }
    }
  }
  
  return calculators;
}

/**
 * Generate a summary report
 */
function generateReport(implemented, planned) {
  const report = {
    totalPlanned: planned.length,
    totalImplemented: implemented.size,
    implementedList: [],
    missingList: [],
    byCategory: {},
  };

  // Group by category
  for (const calc of planned) {
    if (!report.byCategory[calc.category]) {
      report.byCategory[calc.category] = {
        total: 0,
        implemented: 0,
        calculators: [],
      };
    }
    
    report.byCategory[calc.category].total++;
    
    const isImplemented = implemented.has(calc.id);
    if (isImplemented) {
      report.byCategory[calc.category].implemented++;
      report.implementedList.push(calc);
    } else {
      report.missingList.push(calc);
    }
    
    report.byCategory[calc.category].calculators.push({
      ...calc,
      implemented: isImplemented,
    });
  }

  return report;
}

/**
 * Print the report to console
 */
function printReport(report) {
  console.log('\n' + '='.repeat(60));
  console.log('  CalHub Calculator Scanner Report');
  console.log('='.repeat(60));
  console.log(`\n📊 Summary:`);
  console.log(`   Total Planned:    ${report.totalPlanned}`);
  console.log(`   Total Implemented: ${report.totalImplemented}`);
  console.log(`   Total Missing:     ${report.totalPlanned - report.totalImplemented}`);
  console.log(`   Progress:          ${((report.totalImplemented / report.totalPlanned) * 100).toFixed(1)}%`);
  
  console.log(`\n📁 By Category:`);
  for (const [category, data] of Object.entries(report.byCategory)) {
    const categoryName = categoryNames[category] || category;
    const progress = ((data.implemented / data.total) * 100).toFixed(0);
    const bar = '█'.repeat(Math.floor(data.implemented / data.total * 10)) + '░'.repeat(10 - Math.floor(data.implemented / data.total * 10));
    console.log(`   ${categoryName}`);
    console.log(`      [${bar}] ${data.implemented}/${data.total} (${progress}%)`);
  }
  
  console.log(`\n✅ Implemented Calculators (${report.implementedList.length}):`);
  for (const calc of report.implementedList) {
    console.log(`   [x] ${calc.name} (${calc.category})`);
  }
  
  console.log(`\n⬜ Missing Calculators (${report.missingList.length}):`);
  for (const calc of report.missingList) {
    console.log(`   [ ] ${calc.name} (${calc.category})`);
  }
  
  console.log('\n' + '='.repeat(60));
}

/**
 * Main function
 */
function main() {
  console.log('🔍 Scanning calculators...\n');
  
  const implemented = scanImplementedCalculators();
  const planned = parsePlannedCalculators();
  const report = generateReport(implemented, planned);
  
  printReport(report);
  
  // Output JSON for CI/CD
  if (process.argv.includes('--json')) {
    console.log('\n📄 JSON Output:');
    console.log(JSON.stringify(report, null, 2));
  }
  
  // Check if tracking file is up to date
  console.log('\n📝 Checking tracking file...');
  const trackingContent = fs.readFileSync(TRACKING_FILE, 'utf-8');
  
  // Check for discrepancies
  let discrepancies = 0;
  for (const calc of planned) {
    const isImplemented = implemented.has(calc.id);
    const trackerPattern = new RegExp(`${calc.name}.*\\[([x!~ ])\\]`);
    const match = trackingContent.match(trackerPattern);
    
    if (match) {
      const status = match[1];
      if (isImplemented && status === ' ') {
        console.log(`   ⚠️  ${calc.name}: Implemented but marked as not started in tracker`);
        discrepancies++;
      } else if (!isImplemented && status === 'x') {
        console.log(`   ⚠️  ${calc.name}: Not implemented but marked as completed in tracker`);
        discrepancies++;
      }
    }
  }
  
  if (discrepancies === 0) {
    console.log('   ✅ Tracking file is up to date!');
  } else {
    console.log(`   ⚠️  Found ${discrepancies} discrepancies. Consider updating calculators.md`);
  }
  
  return report;
}

// Run the script
const report = main();

module.exports = { scanImplementedCalculators, parsePlannedCalculators, generateReport };