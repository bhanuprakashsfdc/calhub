import { Link } from 'react-router-dom';
import { categories, calculators } from '../data/calculators';
import { getCalculatorsByCategory } from '../data/calculators';
import CategoryCard from '../components/CategoryCard';
import CalculatorCard from '../components/CalculatorCard';
import SearchBar from '../components/SearchBar';

export default function HomePage() {
  const trendingCalculators = calculators.slice(0, 6);

  return (
    <div>
      {/* Hero Section - Wise style: dark with gradient accents */}
      <section className="relative bg-white dark:bg-[#0a0a0a] border-b border-gray-200 dark:border-gray-800 overflow-hidden">
        {/* Gradient background effect - Wise style */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/10 via-secondary-500/5 to-primary-600/10 dark:from-primary-500/20 dark:via-secondary-500/10 dark:to-primary-600/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/20 dark:bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-500/20 dark:bg-secondary-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-primary-100/80 dark:bg-primary-900/40 
                           border border-primary-200 dark:border-primary-800 text-primary-700 dark:text-primary-300 
                           text-sm font-semibold mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary-500 mr-2 animate-pulse" />
              All-in-one calculator platform
            </div>

            {/* Heading - Larger and bolder like Wise */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight leading-tight">
              Calculate anything,<br />
              <span className="bg-gradient-to-r from-primary-600 via-primary-500 to-secondary-500 bg-clip-text text-transparent">
                anytime, anywhere
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-10 leading-relaxed">
              A professional calculator platform for finance, health, math, 
              and everyday calculations. Fast, accurate, and free.
            </p>

            {/* Search Bar - Larger and more prominent */}
            <div className="max-w-2xl mb-10">
              <SearchBar />
            </div>

            {/* Quick links */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <span className="text-gray-500 dark:text-gray-500 font-medium">Popular:</span>
              <Link to="/calculator/finance/emi-calculator" 
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors">
                EMI Calculator
              </Link>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <Link to="/calculator/health/bmi-calculator" 
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors">
                BMI Calculator
              </Link>
              <span className="text-gray-300 dark:text-gray-700">•</span>
              <Link to="/calculator/math/percentage-calculator" 
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-semibold transition-colors">
                Percentage
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Browse Categories
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Choose a category to explore all available calculators
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              calculatorCount={getCalculatorsByCategory(category.id).length}
            />
          ))}
        </div>
      </section>

      {/* Trending Calculators Section */}
      <section className="bg-gray-50 dark:bg-gray-900/50 py-16 border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              Trending Calculators
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Most popular calculators used by our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {trendingCalculators.map((calculator) => (
              <CalculatorCard key={calculator.id} calculator={calculator} />
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="#all-calculators"
              className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300"
            >
              View all {calculators.length} calculators
              <svg className="ml-1.5 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* All Calculators Section */}
      <section id="all-calculators" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            All Calculators
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Complete list of all available calculators
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((category) => {
            const categoryCalculators = getCalculatorsByCategory(category.id);
            if (categoryCalculators.length === 0) return null;

            return (
              <div key={category.id}>
                <div className="flex items-center space-x-3 mb-6">
                  <div className={`w-10 h-10 rounded-lg ${category.color} flex items-center justify-center`}>
                    <span className="text-xl">{category.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {categoryCalculators.map((calculator) => (
                    <CalculatorCard key={calculator.id} calculator={calculator} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section - Wise style: gradient background */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-primary-900 dark:from-[#0a0a0a] dark:via-gray-950 dark:to-primary-950 py-20 overflow-hidden">
        {/* Decorative gradient orbs */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary-500/20 rounded-full blur-3xl" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
            We're constantly adding new calculators. Let us know what you'd like to see next.
          </p>
          <button className="inline-flex items-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 focus:ring-offset-gray-900">
            Request a Calculator
            <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
        </div>
      </section>
    </div>
  );
}