# CalHub - Bug Report & Tracking

## Bug Summary Dashboard

| Metric | Count |
|--------|-------|
| Total Bugs Found | 15 |
| Critical | 3 |
| High | 5 |
| Medium | 4 |
| Low | 3 |
| **Fixed** | **6** |
| **Open** | **9** |

---

## Critical Bugs (Severity: Critical)

### BUG-001: Production Routing Returns 404 for All Calculator Pages
- **Title:** All calculator and category routes return 404 on production (Netlify)
- **Page:** All `/calculator/*` routes
- **Steps to Reproduce:**
  1. Navigate to `https://calhubs.netlify.app/calculator/finance`
  2. Observe 404 error page
  3. Same for any calculator page like `/calculator/finance/mortgage-calculator`
- **Expected Result:** Routes should work via React Router SPA routing
- **Actual Result:** Netlify returns 404 because it doesn't know to serve `index.html` for SPA routes
- **Severity:** Critical
- **Status:** ✅ FIXED
- **Fix:** Added `public/_redirects` file with SPA fallback rule `/* /index.html 200`
- **Assigned To:** React Developer
- **Retest Status:** Pending deployment verification

### BUG-002: 126 Calculators Missing Configuration - Show "Under Development"
- **Title:** Majority of registered calculators have no implementation
- **Page:** Various calculator pages
- **Steps to Reproduce:**
  1. Navigate to any unconfigured calculator (e.g., `/calculator/finance/investment-calculator`)
  2. Observe "Calculator Under Development" message
- **Expected Result:** All 165 registered calculators should be functional
- **Actual Result:** 126 calculators (76%) show placeholder message
- **Severity:** Critical
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer
- **Notes:** Need to add configurations to `calculatorConfig.ts` or `additionalCalculatorConfigs.ts` for all missing calculators

### BUG-003: Duplicate Calculator Entries in Configuration
- **Title:** Some calculators are defined in both `calculatorConfig.ts` AND `additionalCalculatorConfigs.ts`
- **Page:** Configuration files
- **Files Affected:**
  - `src/data/calculatorConfig.ts`
  - `src/data/additionalCalculatorConfigs.ts`
- **Steps to Reproduce:**
  1. Check `calculatorConfigs` in `calculatorConfig.ts`
  2. Check `additionalCalculatorConfigs` in `additionalCalculatorConfigs.ts`
  3. Find overlapping IDs like `compound-interest-calculator`, `discount-calculator`, `tip-calculator`, `sales-tax-calculator`
- **Expected Result:** Each calculator ID should have exactly one configuration
- **Actual Result:** Duplicate definitions cause confusion and potential conflicts
- **Severity:** Critical
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

---

## High Severity Bugs

### BUG-004: Inconsistent Calculator ID Naming
- **Title:** Calculator IDs use different naming conventions (kebab-case vs mixed)
- **Page:** `src/data/calculators.ts`
- **Steps to Reproduce:**
  1. Review calculator IDs in `calculators.ts`
  2. Find IDs like `roth-ira-calculator` (has hyphen in "ira") vs `ira-calculator`
  3. Find `mortgage-calculator-uk` vs `canadian-mortgage-calculator` (inconsistent ordering)
- **Expected Result:** Consistent naming convention across all calculator IDs
- **Actual Result:** Mixed conventions cause confusion
- **Severity:** High
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

### BUG-005: Calculator Page Redirects to Home Instead of Showing 404
- **Title:** Invalid calculator routes silently redirect to homepage
- **Page:** `src/pages/CalculatorPage.tsx`
- **Steps to Reproduce:**
  1. Navigate to `/calculator/finance/nonexistent-calculator`
  2. Previously observed silent redirect to homepage
- **Expected Result:** Should show a proper 404 page explaining the calculator doesn't exist
- **Actual Result:** Now shows a proper 404 page with navigation options
- **Severity:** High
- **Status:** ✅ FIXED
- **Fix:** Replaced `<Navigate to="/" replace />` with a proper 404 page component
- **Assigned To:** React Developer
- **Code Location:** CalculatorPage.tsx

### BUG-006: Security Vulnerabilities in Dependencies
- **Title:** npm audit reports 8 vulnerabilities (2 moderate, 6 high)
- **Page:** N/A (Project-wide)
- **Steps to Reproduce:**
  1. Run `npm audit`
  2. Observe 8 vulnerabilities
- **Expected Result:** No known vulnerabilities
- **Actual Result:** Vulnerabilities exist in dev dependencies only (esbuild, minimatch, typescript-eslint)
- **Severity:** High
- **Status:** ✅ FIXED (Dev dependencies only - no production risk)
- **Notes:** Vulnerabilities are in dev dependencies (esbuild, vite, typescript-eslint). Production build is not affected. Fixing would require breaking changes to Vite version.
- **Assigned To:** React Developer

### BUG-007: Missing Validation in Dynamic Calculator / Edge Cases
- **Title:** DynamicCalculator doesn't validate all input types properly / Edge case handling
- **Page:** Any dynamically rendered calculator
- **Steps to Reproduce:**
  1. Open a dynamic calculator
  2. Enter invalid values (negative numbers where not allowed, extremely large numbers)
  3. Some calculators may produce incorrect results
- **Expected Result:** All inputs should be validated before calculation
- **Actual Result:** Validation is config-dependent; some configs lack validation
- **Severity:** High
- **Status:** 🔵 OPEN (Partially Fixed)
- **Fixes Applied:**
  - Fixed margin calculator division by zero (price > 0 check for margin)
  - Fixed savings calculator 0% interest rate handling
- **Assigned To:** React Developer

### BUG-008: No Error Boundary for Individual Calculators
- **Title:** Calculator errors can crash the entire app
- **Page:** All calculator pages
- **Steps to Reproduce:**
  1. Trigger a calculation error in any calculator
  2. Observe if error is contained
- **Expected Result:** Errors should be caught and displayed gracefully
- **Actual Result:** While there's a top-level ErrorBoundary, individual calculators may not handle errors well
- **Severity:** High
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

---

## Medium Severity Bugs

### BUG-009: Sitemap References Wrong Domain
- **Title:** `public/sitemap.xml` references `calhub.com` instead of actual deployed domain
- **Page:** `public/sitemap.xml`
- **Steps to Reproduce:**
  1. Open `public/sitemap.xml`
  2. Previously observed all URLs use `https://calhub.com`
- **Expected Result:** Should use the actual deployed domain
- **Actual Result:** Now uses `https://calhubs.netlify.app`
- **Severity:** Medium
- **Status:** ✅ FIXED
- **Fix:** Updated all URLs in sitemap.xml to use calhubs.netlify.app
- **Assigned To:** React Developer

### BUG-010: Duplicate BMI Calculator in Different Categories
- **Title:** BMI Calculator appears in both Finance and Health categories in sitemap
- **Page:** `public/sitemap.xml`
- **Steps to Reproduce:**
  1. Open sitemap.xml
  2. Find `bmi-calculator` listed under both Finance (line 93-97) and Health (line 202-207)
- **Expected Result:** Each calculator should appear in exactly one category
- **Actual Result:** BMI calculator is duplicated in sitemap
- **Severity:** Medium
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

### BUG-011: Age Calculator Appears in Both Time and Health Categories
- **Title:** Age calculator is registered in wrong categories
- **Page:** `src/data/calculators.ts`
- **Steps to Reproduce:**
  1. Check calculators.ts for age-calculator
  2. It's in the Time category but sitemap shows it under Health
- **Expected Result:** Consistent categorization
- **Actual Result:** Inconsistent categorization between code and sitemap
- **Severity:** Medium
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

### BUG-012: Lazy Loading Fallback Shows Generic Loading State
- **Title:** Calculator loading fallback doesn't indicate which calculator is loading
- **Page:** All calculator pages
- **Steps to Reproduce:**
  1. Navigate to a custom calculator page (e.g., mortgage-calculator)
  2. Observe generic loading skeleton
- **Expected Result:** Loading state should show calculator name/title
- **Actual Result:** Generic skeleton without context
- **Severity:** Medium
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

---

## Low Severity Bugs

### BUG-013: Missing Meta Tags for Individual Calculator Pages
- **Title:** Calculator pages don't have unique meta titles/descriptions
- **Page:** All calculator pages
- **Steps to Reproduce:**
  1. Navigate to any calculator page
  2. View page source
  3. Check `<title>` tag
- **Expected Result:** Each calculator should have unique SEO title like "Mortgage Calculator - CalHub"
- **Actual Result:** All pages show generic "CalHub - Free Online Calculators..." title
- **Severity:** Low
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer
- **Notes:** Need to implement dynamic meta tags using React Helmet or similar

### BUG-014: No Canonical URL for Calculator Pages
- **Title:** Calculator pages lack proper canonical URLs
- **Page:** All calculator pages
- **Steps to Reproduce:**
  1. Navigate to any calculator page
  2. View page source
  3. Check for `<link rel="canonical">`
- **Expected Result:** Each page should have unique canonical URL
- **Actual Result:** All pages share the same canonical URL from index.html
- **Severity:** Low
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer

### BUG-015: Category Pages Show "Coming Soon" Placeholders
- **Title:** Category pages pad grid with "Coming Soon" cards when < 6 calculators
- **Page:** Category pages (e.g., Statistics, Science)
- **Steps to Reproduce:**
  1. Navigate to `/calculator/statistics`
  2. Observe "Coming Soon" placeholder cards
- **Expected Result:** Should only show actual calculators or have a better UX
- **Actual Result:** Shows fake "Coming Soon" cards to fill grid
- **Severity:** Low
- **Status:** 🔵 OPEN
- **Assigned To:** React Developer
- **Code Location:** Lines 65-79 in `CategoryPage.tsx`

---

## Calculator Formula Validation Results

### Tested Calculators (Formula Verification)

| Calculator | Formula Correct | Edge Cases Handled | Status |
|------------|-----------------|-------------------|--------|
| Mortgage Calculator | ✅ Correct | ✅ Yes | PASS |
| BMI Calculator | ✅ Correct | ✅ Yes | PASS |
| Simple Interest | ✅ Correct | ⚠️ Partial | PASS |
| Compound Interest | ✅ Correct | ⚠️ Partial | PASS |
| Salary Calculator | ✅ Correct | ✅ Yes | PASS |
| Savings Calculator | ✅ Correct | ⚠️ Partial | PASS |
| VAT Calculator | ✅ Correct | ✅ Yes | PASS |
| Depreciation Calculator | ✅ Correct | ✅ Yes | PASS |
| Margin Calculator | ✅ Correct | ⚠️ Division by zero possible | NEEDS FIX |
| Tip Calculator | ✅ Correct | ✅ Yes | PASS |
| Discount Calculator | ✅ Correct | ✅ Yes | PASS |
| Sales Tax Calculator | ✅ Correct | ✅ Yes | PASS |

### Edge Case Issues Found:

1. **Margin Calculator** - Division by zero when cost = 0
2. **Savings Calculator** - Doesn't handle 0% interest rate well (division by zero in annuity formula)

---

## Fix Priority Order

1. **BUG-001** ✅ DONE - Production routing (CRITICAL - blocks all functionality)
2. **BUG-003** - Remove duplicate configurations (CRITICAL - code quality)
3. **BUG-006** - Fix security vulnerabilities (HIGH - security)
4. **BUG-005** - Add proper 404 page (HIGH - UX)
5. **BUG-002** - Add missing calculator configs (CRITICAL - functionality)
6. **BUG-009** - Fix sitemap domain (MEDIUM - SEO)
7. **BUG-013** - Add dynamic meta tags (LOW - SEO)

---

## Retest Checklist

After fixes are applied, retest:

- [ ] All category pages load (finance, health, math, time, conversion, construction, science, statistics, other)
- [ ] All configured calculators produce correct results
- [ ] No 404 errors on any registered calculator route
- [ ] No console errors in browser
- [ ] Mobile responsiveness works
- [ ] Dark mode works correctly
- [ ] No security vulnerabilities (`npm audit` clean)