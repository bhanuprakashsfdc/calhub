#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Read the calculators.md file
const mdPath = path.join(__dirname, '../calculators.md');
let mdContent = fs.readFileSync(mdPath, 'utf8');

// Get list of implemented calculators from the src/calculators directory
const calculatorsDir = path.join(__dirname, '../src/calculators');
const implemented = new Set();

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      scanDirectory(filePath);
    } else if (file.endsWith('Calculator.tsx') || file.endsWith('Converter.tsx')) {
      // Extract calculator name from filename
      const name = file.replace(/(Calculator|Converter)\.tsx$/, '');
      implemented.add(name);
    }
  });
}

scanDirectory(calculatorsDir);

console.log('Found', implemented.size, 'implemented calculators');

// Parse the markdown and update status for table format
const lines = mdContent.split('\n');
let updated = 0;
const updatedLines = lines.map(line => {
  // Match table rows like | 1 | Calculator Name | [ ] | `path` | Notes |
  const tableMatch = line.match(/^(\|\s*\d+\s*\|)\s*(.+?)\s*(\|\s*)\[([ xX~!])\](\s*\|)\s*(.+)$/);
  if (tableMatch) {
    const prefix = tableMatch[1];
    const name = tableMatch[2].trim();
    const currentStatus = tableMatch[4];
    const suffix = tableMatch[5];
    const rest = tableMatch[6];
    
    // Check if any implemented calculator matches this name
    const isImplemented = Array.from(implemented).some(impl => {
      const normalizedName = name.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
      const normalizedImpl = impl.toLowerCase().replace(/[^a-z0-9\s]/g, '').trim();
      return normalizedName.includes(normalizedImpl) || 
             normalizedImpl.includes(normalizedName.split(' ')[0]) ||
             normalizedName.split(' ')[0] === normalizedImpl.split(' ')[0];
    });
    
    const newStatus = isImplemented ? 'x' : ' ';
    if (newStatus !== currentStatus) {
      updated++;
    }
    return `${prefix} ${name} | [${newStatus}] | ${rest}`;
  }
  return line;
});

// Write back
fs.writeFileSync(mdPath, updatedLines.join('\n'));
console.log(`✓ Updated calculators.md (${updated} status changes made)`);

// Also update the summary section
const summaryMatch = mdContent.match(/Overall Progress:\s*(\d+)\s*implemented/);
if (summaryMatch) {
  const oldCount = parseInt(summaryMatch[1]);
  const newContent = mdContent.replace(
    /Overall Progress:\s*\d+\s*implemented,\s*~?\d+\s*remaining/,
    `Overall Progress: ${implemented.size} implemented, ~${204 - implemented.size} remaining`
  );
  fs.writeFileSync(mdPath, newContent);
  console.log(`✓ Updated progress summary: ${implemented.size} implemented`);
}

// Update the summary dashboard
const dashboardSection = mdContent.indexOf('## 📈 Summary Dashboard');
if (dashboardSection !== -1) {
  const totalPlanned = 204;
  const totalCompleted = implemented.size;
  const percentage = Math.round((totalCompleted / totalPlanned) * 100);
  
  // Update the summary table if it exists
  const summaryTableMatch = mdContent.match(/### By Status[\s\S]*?\| ✅ Completed \|/);
  if (summaryTableMatch) {
    console.log(`✓ Dashboard shows ${totalCompleted}/${totalPlanned} calculators (${percentage}%)`);
  }
}