import { Link } from 'react-router-dom';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
  calculatorCount: number;
}

export default function CategoryCard({ category, calculatorCount }: CategoryCardProps) {
  return (
    <Link
      to={`/calculator/${category.id}`}
      className="group relative bg-white dark:bg-gray-900/50 rounded-xl border border-gray-200 dark:border-gray-800 
               p-5 transition-all duration-200 hover:border-primary-400 dark:hover:border-primary-600 
               hover:shadow-lg hover:shadow-primary-500/10 dark:hover:shadow-primary-500/5"
    >
      <div className="flex items-start space-x-4">
        {/* Icon - Wise style with subtle background */}
        <div className={`w-12 h-12 rounded-xl ${category.color} flex items-center justify-center flex-shrink-0 
                       group-hover:scale-110 transition-transform duration-200`}>
          <span className="text-xl text-white">{category.icon}</span>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {category.name}
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
            {category.description}
          </p>
          
          {/* Calculator count - Wise style badge */}
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium 
                           bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
              {calculatorCount} calculator{calculatorCount !== 1 ? 's' : ''}
            </span>
          </div>
        </div>

        {/* Arrow icon - appears on hover */}
        <div className="flex-shrink-0 opacity-0 group-hover:opacity-100 transform translate-x-1 
                       group-hover:translate-x-0 transition-all duration-200">
          <svg className="w-5 h-5 text-primary-600 dark:text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
