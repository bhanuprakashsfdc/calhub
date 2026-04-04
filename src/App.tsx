import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ErrorBoundary from './components/ErrorBoundary';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import CalculatorPage from './pages/CalculatorPage';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="calculator/:category" element={<CategoryPage />} />
            <Route path="calculator/:category/:name" element={<CalculatorPage />} />
            {/* .html extension routes for SEO compatibility */}
            <Route path="calculator/:category.html" element={<CategoryPage />} />
            <Route path="calculator/:category/:name.html" element={<CalculatorPage />} />
          </Route>
        </Routes>
      </Router>
    </ErrorBoundary>
  );
}

export default App;