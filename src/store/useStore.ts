import { create } from 'zustand';
import { Calculator, CalculatorCategory, CalculatorResult } from '../types';
import { calculators, searchCalculators, getCalculatorsByCategory } from '../data/calculators';

interface AppState {
  // Search
  searchQuery: string;
  searchResults: Calculator[];
  setSearchQuery: (query: string) => void;
  
  // Recent calculators
  recentCalculators: string[];
  addRecentCalculator: (id: string) => void;
  clearRecentCalculators: () => void;
  
  // Favorites
  favoriteCalculators: string[];
  toggleFavorite: (id: string) => void;
  
  // Dark mode
  darkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (enabled: boolean) => void;
  
  // Calculator results cache
  resultsCache: Record<string, CalculatorResult>;
  setCalculatorResult: (calculatorId: string, result: CalculatorResult) => void;
  
  // Getters
  getFilteredCalculators: () => Calculator[];
  getCalculatorsByCategory: (category: CalculatorCategory) => Calculator[];
}

export const useStore = create<AppState>((set, get) => ({
  // Search state
  searchQuery: '',
  searchResults: calculators,
  setSearchQuery: (query: string) => {
    set({ 
      searchQuery: query,
      searchResults: searchCalculators(query)
    });
  },
  
  // Recent calculators
  recentCalculators: [],
  addRecentCalculator: (id: string) => {
    const recent = get().recentCalculators.filter((r) => r !== id);
    set({ recentCalculators: [id, ...recent].slice(0, 10) });
  },
  clearRecentCalculators: () => set({ recentCalculators: [] }),
  
  // Favorites
  favoriteCalculators: [],
  toggleFavorite: (id: string) => {
    const favorites = get().favoriteCalculators;
    if (favorites.includes(id)) {
      set({ favoriteCalculators: favorites.filter((f) => f !== id) });
    } else {
      set({ favoriteCalculators: [...favorites, id] });
    }
  },
  
  // Dark mode
  darkMode: false,
  toggleDarkMode: () => set({ darkMode: !get().darkMode }),
  setDarkMode: (enabled: boolean) => set({ darkMode: enabled }),
  
  // Results cache
  resultsCache: {},
  setCalculatorResult: (calculatorId: string, result: CalculatorResult) => {
    set({ 
      resultsCache: { ...get().resultsCache, [calculatorId]: result }
    });
  },
  
  // Getters
  getFilteredCalculators: () => {
    const { searchQuery } = get();
    return searchCalculators(searchQuery);
  },
  getCalculatorsByCategory: (category: CalculatorCategory) => {
    return getCalculatorsByCategory(category);
  },
}));