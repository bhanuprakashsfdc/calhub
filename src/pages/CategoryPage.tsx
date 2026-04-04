import { useParams, Link } from 'react-router-dom';
import { categories, getCalculatorsByCategory } from '../data/calculators';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  
  const categoryData = categories.find(c => c.id === category);
  const categoryCalculators = getCalculatorsByCategory(category as any);

  if (!categoryData) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Category Not Found</h1>
          <Link to="/" className="text-primary-600 hover:text-primary-500">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Category Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-3 mb-3">
          <span className="text-3xl">{categoryData.icon}</span>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              {categoryData.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl">
              {categoryData.description}
            </p>
          </div>
        </div>
      </div>

      {/* Calculator Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categoryCalculators.map((calculator) => (
          <Link
            key={calculator.id}
            to={calculator.path}
            className="card hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-start space-x-4">
              <span className="text-3xl group-hover:scale-110 transition-transform">
                {calculator.icon}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                  {calculator.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {calculator.description}
                </p>
              </div>
            </div>
          </Link>
        ))}

        {/* Coming Soon placeholders */}
        {Array.from({ length: Math.max(0, 6 - categoryCalculators.length) }).map((_, i) => (
          <div key={i} className="card opacity-50">
            <div className="flex items-start space-x-4">
              <span className="text-3xl">🚧</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Coming Soon
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  More calculators in this category are being added.
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Back to Home */}
      <div className="mt-8 text-center">
        <Link
          to="/"
          className="inline-flex items-center text-primary-600 hover:text-primary-500 font-medium"
        >
          ← Back to All Categories
        </Link>
      </div>
    </div>
  );
}