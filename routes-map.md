# CalHub - Complete Routes Map

## Application Structure

### Base Routes (React Router)
| Route | Component | Status | Notes |
|-------|-----------|--------|-------|
| `/` | HomePage | ✅ Working | Main landing page with all categories |
| `/calculator/:category` | CategoryPage | ✅ Working (dev) / ❌ 404 (prod) | Category listing page |
| `/calculator/:category/:name` | CalculatorPage | ✅ Working (dev) / ❌ 404 (prod) | Individual calculator page |
| `/calculator/:category.html` | CategoryPage | ✅ Working (dev) / ❌ 404 (prod) | SEO-friendly category URL |
| `/calculator/:category/:name.html` | CalculatorPage | ✅ Working (dev) / ❌ 404 (prod) | SEO-friendly calculator URL |

## Categories (9 total)

### 1. Finance (`/calculator/finance`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| mortgage-calculator | Mortgage Calculator | `/calculator/finance/mortgage-calculator` | ✅ Configured |
| interest-calculator | Interest Calculator | `/calculator/finance/interest-calculator` | ⚠️ Missing config |
| payment-calculator | Payment Calculator | `/calculator/finance/payment-calculator` | ⚠️ Missing config |
| amortization-calculator | Amortization Calculator | `/calculator/finance/amortization-calculator` | ⚠️ Missing config |
| investment-calculator | Investment Calculator | `/calculator/finance/investment-calculator` | ⚠️ Missing config |
| inflation-calculator | Inflation Calculator | `/calculator/finance/inflation-calculator` | ✅ Configured |
| mortgage-payoff-calculator | Mortgage Payoff Calculator | `/calculator/finance/mortgage-payoff-calculator` | ⚠️ Missing config |
| salary-calculator | Salary Calculator | `/calculator/finance/salary-calculator` | ✅ Configured |
| 401k-calculator | 401K Calculator | `/calculator/finance/401k-calculator` | ⚠️ Missing config |
| interest-rate-calculator | Interest Rate Calculator | `/calculator/finance/interest-rate-calculator` | ⚠️ Missing config |
| house-affordability-calculator | House Affordability Calculator | `/calculator/finance/house-affordability-calculator` | ⚠️ Missing config |
| savings-calculator | Savings Calculator | `/calculator/finance/savings-calculator` | ✅ Configured |
| rent-calculator | Rent Calculator | `/calculator/finance/rent-calculator` | ⚠️ Missing config |
| marriage-tax-calculator | Marriage Tax Calculator | `/calculator/finance/marriage-tax-calculator` | ⚠️ Missing config |
| estate-tax-calculator | Estate Tax Calculator | `/calculator/finance/estate-tax-calculator` | ⚠️ Missing config |
| pension-calculator | Pension Calculator | `/calculator/finance/pension-calculator` | ⚠️ Missing config |
| social-security-calculator | Social Security Calculator | `/calculator/finance/social-security-calculator` | ⚠️ Missing config |
| annuity-calculator | Annuity Calculator | `/calculator/finance/annuity-calculator` | ⚠️ Missing config |
| annuity-payout-calculator | Annuity Payout Calculator | `/calculator/finance/annuity-payout-calculator` | ⚠️ Missing config |
| credit-cards-payoff-calculator | Credit Cards Payoff Calculator | `/calculator/finance/credit-cards-payoff-calculator` | ⚠️ Missing config |
| debt-payoff-calculator | Debt Payoff Calculator | `/calculator/finance/debt-payoff-calculator` | ⚠️ Missing config |
| debt-consolidation-calculator | Debt Consolidation Calculator | `/calculator/finance/debt-consolidation-calculator` | ⚠️ Missing config |
| repayment-calculator | Repayment Calculator | `/calculator/finance/repayment-calculator` | ⚠️ Missing config |
| college-cost-calculator | College Cost Calculator | `/calculator/finance/college-cost-calculator` | ⚠️ Missing config |
| simple-interest-calculator | Simple Interest Calculator | `/calculator/finance/simple-interest-calculator` | ✅ Configured |
| cd-calculator | CD Calculator | `/calculator/finance/cd-calculator` | ✅ Configured |
| bond-calculator | Bond Calculator | `/calculator/finance/bond-calculator` | ✅ Configured |
| mutual-fund-calculator | Mutual Fund Calculator | `/calculator/finance/mutual-fund-calculator` | ✅ Configured |
| roth-ira-calculator | Roth IRA Calculator | `/calculator/finance/roth-ira-calculator` | ⚠️ Missing config |
| ira-calculator | IRA Calculator | `/calculator/finance/ira-calculator` | ✅ Configured |
| rmd-calculator | RMD Calculator | `/calculator/finance/rmd-calculator` | ✅ Configured |
| vat-calculator | VAT Calculator | `/calculator/finance/vat-calculator` | ✅ Configured |
| auto-lease-calculator | Auto Lease Calculator | `/calculator/finance/auto-lease-calculator` | ⚠️ Missing config |
| depreciation-calculator | Depreciation Calculator | `/calculator/finance/depreciation-calculator` | ✅ Configured |
| average-return-calculator | Average Return Calculator | `/calculator/finance/average-return-calculator` | ⚠️ Missing config |
| margin-calculator | Margin Calculator | `/calculator/finance/margin-calculator` | ✅ Configured |
| business-loan-calculator | Business Loan Calculator | `/calculator/finance/business-loan-calculator` | ⚠️ Missing config |
| debt-to-income-calculator | Debt-to-Income Calculator | `/calculator/finance/debt-to-income-calculator` | ⚠️ Missing config |
| real-estate-calculator | Real Estate Calculator | `/calculator/finance/real-estate-calculator` | ⚠️ Missing config |
| take-home-paycheck-calculator | Take-Home-Paycheck Calculator | `/calculator/finance/take-home-paycheck-calculator` | ⚠️ Missing config |
| personal-loan-calculator | Personal Loan Calculator | `/calculator/finance/personal-loan-calculator` | ⚠️ Missing config |
| boat-loan-calculator | Boat Loan Calculator | `/calculator/finance/boat-loan-calculator` | ⚠️ Missing config |
| lease-calculator | Lease Calculator | `/calculator/finance/lease-calculator` | ⚠️ Missing config |
| refinance-calculator | Refinance Calculator | `/calculator/finance/refinance-calculator` | ⚠️ Missing config |
| budget-calculator | Budget Calculator | `/calculator/finance/budget-calculator` | ⚠️ Missing config |
| rental-property-calculator | Rental Property Calculator | `/calculator/finance/rental-property-calculator` | ⚠️ Missing config |
| irr-calculator | IRR Calculator | `/calculator/finance/irr-calculator` | ⚠️ Missing config |
| roi-calculator | ROI Calculator | `/calculator/finance/roi-calculator` | ⚠️ Missing config |
| apr-calculator | APR Calculator | `/calculator/finance/apr-calculator` | ⚠️ Missing config |
| fha-loan-calculator | FHA Loan Calculator | `/calculator/finance/fha-loan-calculator` | ⚠️ Missing config |
| va-mortgage-calculator | VA Mortgage Calculator | `/calculator/finance/va-mortgage-calculator` | ⚠️ Missing config |
| home-equity-loan-calculator | Home Equity Loan Calculator | `/calculator/finance/home-equity-loan-calculator` | ⚠️ Missing config |
| heloc-calculator | HELOC Calculator | `/calculator/finance/heloc-calculator` | ⚠️ Missing config |
| down-payment-calculator | Down Payment Calculator | `/calculator/finance/down-payment-calculator` | ⚠️ Missing config |
| rent-vs-buy-calculator | Rent vs. Buy Calculator | `/calculator/finance/rent-vs-buy-calculator` | ⚠️ Missing config |
| payback-period-calculator | Payback Period Calculator | `/calculator/finance/payback-period-calculator` | ⚠️ Missing config |
| present-value-calculator | Present Value Calculator | `/calculator/finance/present-value-calculator` | ⚠️ Missing config |
| future-value-calculator | Future Value Calculator | `/calculator/finance/future-value-calculator` | ⚠️ Missing config |
| commission-calculator | Commission Calculator | `/calculator/finance/commission-calculator` | ✅ Configured |
| loan-calculator | Loan Calculator | `/calculator/finance/loan-calculator` | ✅ Custom Component |
| mortgage-calculator-uk | Mortgage Calculator UK | `/calculator/finance/mortgage-calculator-uk` | ⚠️ Missing config |
| canadian-mortgage-calculator | Canadian Mortgage Calculator | `/calculator/finance/canadian-mortgage-calculator` | ⚠️ Missing config |
| mortgage-amortization-calculator | Mortgage Amortization Calculator | `/calculator/finance/mortgage-amortization-calculator` | ⚠️ Missing config |
| percent-off-calculator | Percent Off Calculator | `/calculator/finance/percent-off-calculator` | ✅ Configured |
| credit-card-calculator | Credit Card Calculator | `/calculator/finance/credit-card-calculator` | ⚠️ Missing config |
| retirement-calculator | Retirement Calculator | `/calculator/finance/retirement-calculator` | ✅ Custom Component |
| compound-interest-calculator | Compound Interest Calculator | `/calculator/finance/compound-interest-calculator` | ✅ Configured |
| income-tax-calculator | Income Tax Calculator | `/calculator/finance/income-tax-calculator` | ✅ Custom Component |
| sales-tax-calculator | Sales Tax Calculator | `/calculator/finance/sales-tax-calculator` | ✅ Configured |
| tip-calculator | Tip Calculator | `/calculator/finance/tip-calculator` | ✅ Configured |
| discount-calculator | Discount Calculator | `/calculator/finance/discount-calculator` | ✅ Configured |
| emi-calculator | EMI Calculator | `/calculator/finance/emi-calculator` | ✅ Custom Component |

### 2. Health & Fitness (`/calculator/health`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| bmi-calculator | BMI Calculator | `/calculator/health/bmi-calculator` | ✅ Custom Component |
| calorie-calculator | Calorie Calculator | `/calculator/health/calorie-calculator` | ⚠️ Missing config |
| bmr-calculator | BMR Calculator | `/calculator/health/bmr-calculator` | ✅ Custom Component |
| body-fat-calculator | Body Fat Calculator | `/calculator/health/body-fat-calculator` | ✅ Custom Component |
| pregnancy-calculator | Pregnancy Calculator | `/calculator/health/pregnancy-calculator` | ⚠️ Missing config |
| ideal-weight-calculator | Ideal Weight Calculator | `/calculator/health/ideal-weight-calculator` | ⚠️ Missing config |
| macro-calculator | Macro Calculator | `/calculator/health/macro-calculator` | ⚠️ Missing config |
| pregnancy-weight-gain-calculator | Pregnancy Weight Gain Calculator | `/calculator/health/pregnancy-weight-gain-calculator` | ⚠️ Missing config |
| pregnancy-conception-calculator | Pregnancy Conception Calculator | `/calculator/health/pregnancy-conception-calculator` | ⚠️ Missing config |
| due-date-calculator | Due Date Calculator | `/calculator/health/due-date-calculator` | ⚠️ Missing config |
| pace-calculator | Pace Calculator | `/calculator/health/pace-calculator` | ⚠️ Missing config |
| army-body-fat-calculator | Army Body Fat Calculator | `/calculator/health/army-body-fat-calculator` | ⚠️ Missing config |
| carbohydrate-calculator | Carbohydrate Calculator | `/calculator/health/carbohydrate-calculator` | ⚠️ Missing config |
| lean-body-mass-calculator | Lean Body Mass Calculator | `/calculator/health/lean-body-mass-calculator` | ⚠️ Missing config |
| healthy-weight-calculator | Healthy Weight Calculator | `/calculator/health/healthy-weight-calculator` | ⚠️ Missing config |
| calories-burned-calculator | Calories Burned Calculator | `/calculator/health/calories-burned-calculator` | ⚠️ Missing config |
| one-rep-max-calculator | One Rep Max Calculator | `/calculator/health/one-rep-max-calculator` | ⚠️ Missing config |
| target-heart-rate-calculator | Target Heart Rate Calculator | `/calculator/health/target-heart-rate-calculator` | ⚠️ Missing config |
| protein-calculator | Protein Calculator | `/calculator/health/protein-calculator` | ⚠️ Missing config |
| fat-intake-calculator | Fat Intake Calculator | `/calculator/health/fat-intake-calculator` | ⚠️ Missing config |
| tdee-calculator | TDEE Calculator | `/calculator/health/tdee-calculator` | ⚠️ Missing config |
| ovulation-calculator | Ovulation Calculator | `/calculator/health/ovulation-calculator` | ⚠️ Missing config |
| conception-calculator | Conception Calculator | `/calculator/health/conception-calculator` | ⚠️ Missing config |
| period-calculator | Period Calculator | `/calculator/health/period-calculator` | ⚠️ Missing config |
| gfr-calculator | GFR Calculator | `/calculator/health/gfr-calculator` | ⚠️ Missing config |
| body-type-calculator | Body Type Calculator | `/calculator/health/body-type-calculator` | ⚠️ Missing config |
| body-surface-area-calculator | Body Surface Area Calculator | `/calculator/health/body-surface-area-calculator` | ⚠️ Missing config |
| bac-calculator | BAC Calculator | `/calculator/health/bac-calculator` | ⚠️ Missing config |
| anorexic-bmi-calculator | Anorexic BMI Calculator | `/calculator/health/anorexic-bmi-calculator` | ⚠️ Missing config |
| weight-watcher-points-calculator | Weight Watcher Points Calculator | `/calculator/health/weight-watcher-points-calculator` | ⚠️ Missing config |
| overweight-calculator | Overweight Calculator | `/calculator/health/overweight-calculator` | ⚠️ Missing config |

### 3. Math (`/calculator/math`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| basic-calculator | Basic Calculator | `/calculator/math/basic-calculator` | ⚠️ Missing config |
| scientific-calculator | Scientific Calculator | `/calculator/math/scientific-calculator` | ✅ Custom Component |
| percentage-calculator | Percentage Calculator | `/calculator/math/percentage-calculator` | ✅ Custom Component |
| fraction-calculator | Fraction Calculator | `/calculator/math/fraction-calculator` | ⚠️ Missing config |
| average-calculator | Average Calculator | `/calculator/math/average-calculator` | ⚠️ Missing config |
| ratio-calculator | Ratio Calculator | `/calculator/math/ratio-calculator` | ⚠️ Missing config |
| triangle-calculator | Triangle Calculator | `/calculator/math/triangle-calculator` | ⚠️ Missing config |
| volume-calculator | Volume Calculator | `/calculator/math/volume-calculator` | ⚠️ Missing config |
| variance-calculator | Variance Calculator | `/calculator/math/variance-calculator` | ⚠️ Missing config |
| random-number-generator | Random Number Generator | `/calculator/math/random-number-generator` | ⚠️ Missing config |
| percent-error-calculator | Percent Error Calculator | `/calculator/math/percent-error-calculator` | ⚠️ Missing config |
| exponent-calculator | Exponent Calculator | `/calculator/math/exponent-calculator` | ⚠️ Missing config |
| binary-calculator | Binary Calculator | `/calculator/math/binary-calculator` | ⚠️ Missing config |
| hex-calculator | Hex Calculator | `/calculator/math/hex-calculator` | ⚠️ Missing config |
| half-life-calculator | Half-Life Calculator | `/calculator/math/half-life-calculator` | ⚠️ Missing config |
| quadratic-formula-calculator | Quadratic Formula Calculator | `/calculator/math/quadratic-formula-calculator` | ⚠️ Missing config |
| slope-calculator | Slope Calculator | `/calculator/math/slope-calculator` | ⚠️ Missing config |
| log-calculator | Log Calculator | `/calculator/math/log-calculator` | ⚠️ Missing config |
| area-calculator | Area Calculator | `/calculator/math/area-calculator` | ⚠️ Missing config |
| sample-size-calculator | Sample Size Calculator | `/calculator/math/sample-size-calculator` | ⚠️ Missing config |
| probability-calculator | Probability Calculator | `/calculator/math/probability-calculator` | ⚠️ Missing config |
| statistics-calculator | Statistics Calculator | `/calculator/math/statistics-calculator` | ⚠️ Missing config |
| mean-median-mode-calculator | Mean, Median, Mode, Range Calculator | `/calculator/math/mean-median-mode-calculator` | ⚠️ Missing config |
| permutation-combination-calculator | Permutation and Combination Calculator | `/calculator/math/permutation-combination-calculator` | ⚠️ Missing config |
| z-score-calculator | Z-score Calculator | `/calculator/math/z-score-calculator` | ⚠️ Missing config |
| confidence-interval-calculator | Confidence Interval Calculator | `/calculator/math/confidence-interval-calculator` | ⚠️ Missing config |
| distance-calculator | Distance Calculator | `/calculator/math/distance-calculator` | ⚠️ Missing config |
| circle-calculator | Circle Calculator | `/calculator/math/circle-calculator` | ⚠️ Missing config |
| surface-area-calculator | Surface Area Calculator | `/calculator/math/surface-area-calculator` | ⚠️ Missing config |
| pythagorean-calculator | Pythagorean Theorem Calculator | `/calculator/math/pythagorean-calculator` | ⚠️ Missing config |
| right-triangle-calculator | Right Triangle Calculator | `/calculator/math/right-triangle-calculator` | ⚠️ Missing config |
| root-calculator | Root Calculator | `/calculator/math/root-calculator` | ⚠️ Missing config |
| lcm-calculator | Least Common Multiple Calculator | `/calculator/math/lcm-calculator` | ⚠️ Missing config |
| gcf-calculator | Greatest Common Factor Calculator | `/calculator/math/gcf-calculator` | ⚠️ Missing config |
| factor-calculator | Factor Calculator | `/calculator/math/factor-calculator` | ⚠️ Missing config |
| rounding-calculator | Rounding Calculator | `/calculator/math/rounding-calculator` | ⚠️ Missing config |
| matrix-calculator | Matrix Calculator | `/calculator/math/matrix-calculator` | ⚠️ Missing config |
| scientific-notation-calculator | Scientific Notation Calculator | `/calculator/math/scientific-notation-calculator` | ⚠️ Missing config |
| big-number-calculator | Big Number Calculator | `/calculator/math/big-number-calculator` | ⚠️ Missing config |
| prime-factorization-calculator | Prime Factorization Calculator | `/calculator/math/prime-factorization-calculator` | ⚠️ Missing config |
| common-factor-calculator | Common Factor Calculator | `/calculator/math/common-factor-calculator` | ⚠️ Missing config |
| long-division-calculator | Long Division Calculator | `/calculator/math/long-division-calculator` | ⚠️ Missing config |
| p-value-calculator | P-value Calculator | `/calculator/math/p-value-calculator` | ⚠️ Missing config |

### 4. Time & Date (`/calculator/time`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| age-calculator | Age Calculator | `/calculator/time/age-calculator` | ✅ Custom Component |
| date-calculator | Date Calculator | `/calculator/time/date-calculator` | ⚠️ Missing config |
| time-duration-calculator | Time Duration Calculator | `/calculator/time/time-duration-calculator` | ⚠️ Missing config |
| hours-calculator | Hours Calculator | `/calculator/time/hours-calculator` | ⚠️ Missing config |
| time-card-calculator | Time Card Calculator | `/calculator/time/time-card-calculator` | ⚠️ Missing config |
| time-zone-calculator | Time Zone Calculator | `/calculator/time/time-zone-calculator` | ⚠️ Missing config |
| day-counter | Day Counter | `/calculator/time/day-counter` | ⚠️ Missing config |
| day-of-week-calculator | Day of Week Calculator | `/calculator/time/day-of-week-calculator` | ⚠️ Missing config |

### 5. Conversion (`/calculator/conversion`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| currency-converter | Currency Converter | `/calculator/conversion/currency-converter` | ⚠️ Missing config |
| unit-converter | Unit Converter | `/calculator/conversion/unit-converter` | ⚠️ Missing config |
| length-converter | Length Converter | `/calculator/conversion/length-converter` | ⚠️ Missing config |
| weight-converter | Weight Converter | `/calculator/conversion/weight-converter` | ⚠️ Missing config |
| temperature-converter | Temperature Converter | `/calculator/conversion/temperature-converter` | ⚠️ Missing config |
| fuel-cost-calculator | Fuel Cost Calculator | `/calculator/conversion/fuel-cost-calculator` | ⚠️ Missing config |
| voltage-drop-calculator | Voltage Drop Calculator | `/calculator/conversion/voltage-drop-calculator` | ⚠️ Missing config |
| btu-calculator | BTU Calculator | `/calculator/conversion/btu-calculator` | ⚠️ Missing config |
| shoe-size-converter | Shoe Size Converter | `/calculator/conversion/shoe-size-converter` | ⚠️ Missing config |
| mileage-calculator | Mileage Calculator | `/calculator/conversion/mileage-calculator` | ⚠️ Missing config |
| density-calculator | Density Calculator | `/calculator/conversion/density-calculator` | ⚠️ Missing config |
| molarity-calculator | Molarity Calculator | `/calculator/conversion/molarity-calculator` | ⚠️ Missing config |
| molecular-weight-calculator | Molecular Weight Calculator | `/calculator/conversion/molecular-weight-calculator` | ⚠️ Missing config |
| bandwidth-calculator | Bandwidth Calculator | `/calculator/conversion/bandwidth-calculator` | ⚠️ Missing config |

### 6. Construction (`/calculator/construction`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| square-footage-calculator | Square Footage Calculator | `/calculator/construction/square-footage-calculator` | ⚠️ Missing config |
| concrete-calculator | Concrete Calculator | `/calculator/construction/concrete-calculator` | ⚠️ Missing config |
| tile-calculator | Tile Calculator | `/calculator/construction/tile-calculator` | ⚠️ Missing config |
| roofing-calculator | Roofing Calculator | `/calculator/construction/roofing-calculator` | ⚠️ Missing config |
| mulch-calculator | Mulch Calculator | `/calculator/construction/mulch-calculator` | ⚠️ Missing config |
| gravel-calculator | Gravel Calculator | `/calculator/construction/gravel-calculator` | ⚠️ Missing config |
| stair-calculator | Stair Calculator | `/calculator/construction/stair-calculator` | ⚠️ Missing config |

### 7. Science & Engineering (`/calculator/science`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| ohms-law-calculator | Ohm's Law Calculator | `/calculator/science/ohms-law-calculator` | ⚠️ Missing config |
| speed-calculator | Speed Calculator | `/calculator/science/speed-calculator` | ⚠️ Missing config |
| resistor-calculator | Resistor Calculator | `/calculator/science/resistor-calculator` | ⚠️ Missing config |
| electricity-calculator | Electricity Calculator | `/calculator/science/electricity-calculator` | ⚠️ Missing config |
| horsepower-calculator | Horsepower Calculator | `/calculator/science/horsepower-calculator` | ⚠️ Missing config |
| engine-horsepower-calculator | Engine Horsepower Calculator | `/calculator/science/engine-horsepower-calculator` | ⚠️ Missing config |

### 8. Statistics (`/calculator/statistics`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| standard-deviation-calculator | Standard Deviation Calculator | `/calculator/statistics/standard-deviation-calculator` | ⚠️ Missing config |
| gpa-calculator | GPA Calculator | `/calculator/statistics/gpa-calculator` | ⚠️ Missing config |
| grade-calculator | Grade Calculator | `/calculator/statistics/grade-calculator` | ⚠️ Missing config |
| golf-handicap-calculator | Golf Handicap Calculator | `/calculator/statistics/golf-handicap-calculator` | ⚠️ Missing config |

### 9. Other (`/calculator/other`)
| Calculator ID | Name | Path | Status |
|---------------|------|------|--------|
| height-calculator | Height Calculator | `/calculator/other/height-calculator` | ⚠️ Missing config |
| weight-calculator | Weight Calculator | `/calculator/other/weight-calculator` | ⚠️ Missing config |
| mass-calculator | Mass Calculator | `/calculator/other/mass-calculator` | ⚠️ Missing config |
| ip-subnet-calculator | IP Subnet Calculator | `/calculator/other/ip-subnet-calculator` | ⚠️ Missing config |
| bra-size-calculator | Bra Size Calculator | `/calculator/other/bra-size-calculator` | ⚠️ Missing config |
| password-generator | Password Generator | `/calculator/other/password-generator` | ⚠️ Missing config |
| dice-roller | Dice Roller | `/calculator/other/dice-roller` | ⚠️ Missing config |
| love-calculator | Love Calculator | `/calculator/other/love-calculator` | ⚠️ Missing config |
| gdp-calculator | GDP Calculator | `/calculator/other/gdp-calculator` | ⚠️ Missing config |
| sleep-calculator | Sleep Calculator | `/calculator/other/sleep-calculator` | ⚠️ Missing config |
| tire-size-calculator | Tire Size Calculator | `/calculator/other/tire-size-calculator` | ⚠️ Missing config |
| wind-chill-calculator | Wind Chill Calculator | `/calculator/other/wind-chill-calculator` | ⚠️ Missing config |
| heat-index-calculator | Heat Index Calculator | `/calculator/other/heat-index-calculator` | ⚠️ Missing config |
| dew-point-calculator | Dew Point Calculator | `/calculator/other/dew-point-calculator` | ⚠️ Missing config |
| roman-numeral-converter | Roman Numeral Converter | `/calculator/other/roman-numeral-converter` | ⚠️ Missing config |

## Summary Statistics

| Metric | Count |
|--------|-------|
| Total Categories | 9 |
| Total Calculators | 165 |
| Custom Components | 14 |
| Configured (Dynamic) | 25 |
| Missing Configuration | 126 |
| **Configured Total** | **39** |

## Legend
- ✅ Configured - Calculator has either a custom component or dynamic configuration
- ⚠️ Missing config - Calculator is registered but lacks implementation/config
- ❌ 404 (prod) - Route returns 404 on production (Netlify) but works in development