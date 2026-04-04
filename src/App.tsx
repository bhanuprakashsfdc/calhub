import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import CalculatorPage from './pages/CalculatorPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="calculator/:category" element={<CategoryPage />} />
          <Route path="calculator/:category/:name" element={<CalculatorPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
