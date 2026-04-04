import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2.5 mb-4">
              <div className="w-7 h-7 bg-primary-600 rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-sm">C</span>
              </div>
              <span className="text-lg font-semibold text-gray-900 dark:text-white">CalHub</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-md leading-relaxed">
              A professional calculator platform for all your calculation needs. 
              From finance to health, math to conversions — all in one place.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Categories
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/calculator/finance/emi-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Finance
                </Link>
              </li>
              <li>
                <Link to="/calculator/health/bmi-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Health
                </Link>
              </li>
              <li>
                <Link to="/calculator/math/percentage-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Math
                </Link>
              </li>
              <li>
                <Link to="/calculator/time/age-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Time & Date
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-4 uppercase tracking-wide">
              Popular
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link to="/calculator/finance/emi-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculator/health/bmi-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  BMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculator/finance/sip-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  SIP Calculator
                </Link>
              </li>
              <li>
                <Link to="/calculator/math/percentage-calculator" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  Percentage Calculator
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {currentYear} CalHub. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <Link to="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              Privacy
            </Link>
            <Link to="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              Terms
            </Link>
            <Link to="#" className="text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}