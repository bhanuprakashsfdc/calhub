import { Link } from 'react-router-dom';
import { Calculator } from '../types';

interface CalculatorCardProps {
  calculator: Calculator;
}

export default function CalculatorCard({ calculator }: CalculatorCardProps) {
  return (
    <Link
      to={calculator.path}
      className="group flex items-center space-x-4 p-4 rounded-xl bg-white dark:bg-gray-900/50 
               border border-gray-200 dark:border-gray-800 transition-all duration-200
               hover:border-primary-400 dark:hover:border-primary-600 
               hover:shadow-lg hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5"
    >
      {/* Icon - Wise style */}
      <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-800 
                     flex items-center justify-center group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 
                     transition-colors duration-200">
        <span className="text-xl">{calculator.icon}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-gray-900 dark:text-white group-hover:text-primary-600 
                      dark:group-hover:text-primary-400 transition-colors truncate">
          {calculator.name}
        </h4>
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
          {calculator.description}
        </p>
      </div>

      {/* Arrow - appears on hover */}
      <svg 
        className="flex-shrink-0 w-5 h-5 text-gray-400 group-hover:text-primary-600 
                  dark:group-hover:text-primary-400 group-hover:translate-x-1 transition-all duration-200" 
        fill="none" 
        viewBox="0 0 24 24" 
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
