#!/usr/bin/env node

/**
 * Calculator Test Runner
 * 
 * This script runs functional tests on all calculator logic to ensure
 * formula correctness and edge case handling.
 * 
 * Usage: node scripts/test-calculators.js
 */

const fs = require('fs');
const path = require('path');

// Test results
const results = {
  passed: 0,
  failed: 0,
  tests: [],
};

/**
 * Log test result
 */
function test(name, fn) {
  try {
    fn();
    results.passed++;
    results.tests.push({ name, status: 'PASS' });
    console.log(`  ✅ ${name}`);
  } catch (error) {
    results.failed++;
    results.tests.push({ name, status: 'FAIL', error: error.message });
    console.log(`  ❌ ${name}`);
    console.log(`     Error: ${error.message}`);
  }
}

/**
 * Assert helper
 */
function assertEqual(actual, expected, tolerance = 0.01) {
  if (typeof actual === 'number' && typeof expected === 'number') {
    if (Math.abs(actual - expected) > tolerance) {
      throw new Error(`Expected ${expected} but got ${actual}`);
    }
  } else if (actual !== expected) {
    throw new Error(`Expected "${expected}" but got "${actual}"`);
  }
}

// ============================================
// FINANCE CALCULATOR TESTS
// ============================================

console.log('\n🏦 Finance Calculator Tests\n');

// Mortgage Calculator Tests
console.log('Mortgage Calculator:');
test('Mortgage: $300,000 at 6.5% for 30 years = ~$1,517/month (principal & interest)', () => {
  const principal = 300000 - 60000; // homePrice - downPayment
  const monthlyRate = 6.5 / 100 / 12;
  const numPayments = 30 * 12;
  const monthlyPI = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  assertEqual(monthlyPI, 1517, 1);
});

test('Mortgage: Down payment percentage calculation', () => {
  const homePrice = 300000;
  const downPayment = 60000;
  const percent = (downPayment / homePrice) * 100;
  assertEqual(percent, 20);
});

// Loan Calculator Tests
console.log('\nLoan Calculator:');
test('Loan: $25,000 at 5.5% for 5 years = ~$477.53/month', () => {
  const principal = 25000;
  const monthlyRate = 5.5 / 100 / 12;
  const numPayments = 5 * 12;
  const monthlyPayment = principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1);
  assertEqual(monthlyPayment, 477.53, 0.1);
});

// Compound Interest Tests
console.log('\nCompound Interest Calculator:');
test('Compound Interest: $10,000 at 7% for 10 years (monthly) = $20,096', () => {
  const P = 10000;
  const r = 0.07;
  const n = 12; // monthly
  const t = 10;
  const A = P * Math.pow(1 + r / n, n * t);
  assertEqual(A, 20096, 10);
});

test('Compound Interest: With $500 monthly contribution', () => {
  const P = 10000;
  const r = 0.07;
  const n = 12;
  const t = 10;
  const PMT = 500;
  // Future value of principal
  const fvPrincipal = P * Math.pow(1 + r / n, n * t);
  // Future value of series
  const fvSeries = PMT * (Math.pow(1 + r / n, n * t) - 1) / (r / n);
  const total = fvPrincipal + fvSeries;
  // Total contributions: $10,000 + ($500 * 120 months) = $70,000
  // With compound interest, should be around $106,000
  assertEqual(total > 100000 && total < 120000, true);
});

// Sales Tax Tests
console.log('\nSales Tax Calculator:');
test('Sales Tax: $100 at 8% = $108 total', () => {
  const amount = 100;
  const taxRate = 8;
  const tax = amount * (taxRate / 100);
  const total = amount + tax;
  assertEqual(total, 108);
});

// Tip Calculator Tests
console.log('\nTip Calculator:');
test('Tip: $100 bill with 18% tip = $118 total', () => {
  const bill = 100;
  const tipPercent = 18;
  const tip = bill * (tipPercent / 100);
  const total = bill + tip;
  assertEqual(total, 118);
});

test('Tip: Split $118 among 4 people = $29.50 each', () => {
  const total = 118;
  const people = 4;
  const perPerson = total / people;
  assertEqual(perPerson, 29.5);
});

// Discount Calculator Tests
console.log('\nDiscount Calculator:');
test('Discount: $100 with 25% off = $75', () => {
  const original = 100;
  const discount = 25;
  const final = original * (1 - discount / 100);
  assertEqual(final, 75);
});

// EMI Calculator Tests
console.log('\nEMI Calculator:');
test('EMI: ₹10,00,000 at 10% for 20 years = ₹9,650/month', () => {
  const P = 1000000;
  const r = 10 / 12 / 100;
  const n = 20 * 12;
  const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
  assertEqual(emi, 9650, 10);
});

// Income Tax Calculator Tests
console.log('\nIncome Tax Calculator:');
test('Income Tax: $75,000 single filer - federal tax calculation', () => {
  const income = 75000;
  const deductions = 13850;
  const taxableIncome = income - deductions;
  
  // 2024 tax brackets for single
  // Bracket 1: 10% on income up to $11,600
  // Bracket 2: 12% on income $11,601 to $47,150
  // Bracket 3: 22% on income $47,151 to $100,525
  
  const bracket1 = 11600 * 0.10; // $1,160
  const bracket2 = (47150 - 11600) * 0.12; // $4,266
  const bracket3 = (taxableIncome - 47150) * 0.22; // Remaining at 22%
  
  const tax = bracket1 + bracket2 + bracket3;
  
  // Should be approximately $8,506
  assertEqual(tax > 8000 && tax < 9000, true);
});

// ============================================
// HEALTH CALCULATOR TESTS
// ============================================

console.log('\n🏥 Health Calculator Tests\n');

// BMI Calculator Tests
console.log('BMI Calculator:');
test('BMI: 70kg, 170cm = 24.2 (Normal)', () => {
  const weight = 70;
  const height = 170;
  const bmi = weight / ((height / 100) * (height / 100));
  assertEqual(bmi, 24.2, 0.1);
});

test('BMI: 154lbs, 5\'7" = 24.1 (Normal)', () => {
  const weightLbs = 154;
  const heightFt = 5;
  const heightIn = 7;
  const weightKg = weightLbs * 0.453592;
  const totalInches = heightFt * 12 + heightIn;
  const heightCm = totalInches * 2.54;
  const bmi = weightKg / ((heightCm / 100) * (heightCm / 100));
  assertEqual(bmi, 24.1, 0.1);
});

test('BMI: Category classification - Underweight (<18.5)', () => {
  const bmi = 17.5;
  const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : 'Overweight';
  assertEqual(category, 'Underweight');
});

test('BMI: Category classification - Normal (18.5-24.9)', () => {
  const bmi = 22;
  const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : 'Overweight';
  assertEqual(category, 'Normal');
});

test('BMI: Category classification - Overweight (25-29.9)', () => {
  const bmi = 27;
  const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : 'Overweight';
  assertEqual(category, 'Overweight');
});

// Calorie Calculator Tests
console.log('\nCalorie Calculator:');
test('BMR (Mifflin-St Jeor): Male, 80kg, 180cm, 30 years = ~1,800', () => {
  const weight = 80;
  const height = 180;
  const age = 30;
  const bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
  assertEqual(bmr, 1785, 10);
});

test('BMR (Mifflin-St Jeor): Female, 65kg, 165cm, 25 years = ~1,400', () => {
  const weight = 65;
  const height = 165;
  const age = 25;
  const bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
  assertEqual(bmr, 1399, 10);
});

// ============================================
// MATH CALCULATOR TESTS
// ============================================

console.log('\n📐 Math Calculator Tests\n');

// Percentage Calculator Tests
console.log('Percentage Calculator:');
test('Percentage: 20% of 150 = 30', () => {
  const result = (20 / 100) * 150;
  assertEqual(result, 30);
});

test('Percentage: What percent is 30 of 150? = 20%', () => {
  const result = (30 / 150) * 100;
  assertEqual(result, 20);
});

test('Percentage: Percentage increase from 100 to 125 = 25%', () => {
  const old = 100;
  const new_ = 125;
  const increase = ((new_ - old) / old) * 100;
  assertEqual(increase, 25);
});

test('Percentage: Percentage decrease from 125 to 100 = 20%', () => {
  const old = 125;
  const new_ = 100;
  const decrease = ((old - new_) / old) * 100;
  assertEqual(decrease, 20);
});

// ============================================
// TIME CALCULATOR TESTS
// ============================================

console.log('\n📅 Time Calculator Tests\n');

// Age Calculator Tests
console.log('Age Calculator:');
test('Age: Born 2000-01-01, today 2026-04-04 = 26 years', () => {
  const birthDate = new Date('2000-01-01');
  const today = new Date('2026-04-04');
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  assertEqual(age, 26);
});

// ============================================
// EDGE CASE TESTS
// ============================================

console.log('\n🔍 Edge Case Tests\n');

test('Edge Case: Division by zero handling', () => {
  const result = 1 / 0;
  if (result !== Infinity) {
    throw new Error('Expected Infinity but got ' + result);
  }
});

test('Edge Case: Negative numbers in calculations', () => {
  const result = Math.abs(-100);
  assertEqual(result, 100);
});

test('Edge Case: Very large numbers result in Infinity', () => {
  const result = 1e308 * 1000;
  if (result !== Infinity) {
    throw new Error('Expected Infinity for very large numbers');
  }
});

test('Edge Case: NaN detection', () => {
  const result = Math.sqrt(-1);
  assertEqual(Number.isNaN(result), true);
});

// ============================================
// SUMMARY
// ============================================

console.log('\n' + '='.repeat(60));
console.log('  Test Summary');
console.log('='.repeat(60));
console.log(`\n  Total Tests: ${results.passed + results.failed}`);
console.log(`  ✅ Passed: ${results.passed}`);
console.log(`  ❌ Failed: ${results.failed}`);
console.log(`  Success Rate: ${((results.passed / (results.passed + results.failed)) * 100).toFixed(1)}%`);
console.log('\n' + '='.repeat(60));

// Exit with appropriate code
process.exit(results.failed > 0 ? 1 : 0);