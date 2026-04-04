import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { Calculator } from '../types';

export default function SearchBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  
  const { searchQuery, setSearchQuery, searchResults } = useStore();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setIsOpen(e.target.value.length > 0);
    setHighlightedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setHighlightedIndex((prev) => 
          prev < searchResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : prev));
        break;
      case 'Enter':
        e.preventDefault();
        if (highlightedIndex >= 0 && highlightedIndex < searchResults.length) {
          navigate(searchResults[highlightedIndex].path);
          setIsOpen(false);
          setSearchQuery('');
        }
        break;
      case 'Escape':
        setIsOpen(false);
        break;
    }
  };

  const handleSelectCalculator = (calculator: Calculator) => {
    navigate(calculator.path);
    setIsOpen(false);
    setSearchQuery('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <div className="relative">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <input
          ref={inputRef}
          type="text"
          value={searchQuery}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => searchQuery && setIsOpen(true)}
          placeholder="Search calculators..."
          className="w-full pl-12 pr-4 py-3 text-base rounded-lg border border-gray-300 
                   bg-white text-gray-900
                   placeholder:text-gray-400
                   focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
                   dark:border-gray-700 dark:bg-gray-900/50 dark:text-gray-100
                   dark:placeholder:text-gray-500
                   dark:focus:border-primary-500
                   transition-all duration-200
                   hover:border-gray-400 dark:hover:border-gray-600"
        />
      </div>

      {isOpen && searchResults.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 
                   rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 
                   overflow-hidden z-50 max-h-80 overflow-y-auto animate-slide-down"
        >
          <div className="p-1">
            {searchResults.slice(0, 8).map((calculator, index) => (
              <button
                key={calculator.id}
                onClick={() => handleSelectCalculator(calculator)}
                onMouseEnter={() => setHighlightedIndex(index)}
                className={`w-full text-left px-3 py-2 rounded-md transition-colors ${
                  index === highlightedIndex
                    ? 'bg-primary-50 dark:bg-primary-900/20'
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg">{calculator.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {calculator.name}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {calculator.description}
                    </div>
                  </div>
                  <span className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-800 
                                 text-gray-600 dark:text-gray-400 rounded-full capitalize">
                    {calculator.category}
                  </span>
                </div>
              </button>
            ))}
          </div>
          {searchResults.length > 8 && (
            <div className="px-3 py-2 text-xs text-center text-gray-500 dark:text-gray-400 
                          border-t border-gray-100 dark:border-gray-800">
              Showing 8 of {searchResults.length} results
            </div>
          )}
        </div>
      )}

      {isOpen && searchResults.length === 0 && searchQuery && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-900 
                       rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 
                       p-6 text-center z-50">
          <div className="text-2xl mb-2">🔍</div>
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">No calculators found</p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            Try searching for something else
          </p>
        </div>
      )}
    </div>
  );
}