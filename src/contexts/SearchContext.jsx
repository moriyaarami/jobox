import { createContext, useContext, useState } from 'react';
import { CANDIDATES } from '@/lib/candidates';
import { EMPTY_FILTERS, filterCandidates } from '@/lib/searchFilters';
import { applyProfileState, loadProfileState } from '@/lib/profileStorage';

const SearchContext = createContext();

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider');
  }
  return context;
};

// Mock candidates with local profile edits/deletions applied (demo only,
// see src/lib/profileStorage.js), so search and profile pages agree.
const getVisibleCandidates = () =>
  applyProfileState(CANDIDATES, loadProfileState(localStorage));

export const SearchProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(EMPTY_FILTERS);

  const searchCandidates = async (searchFilters = filters) => {
    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const results = filterCandidates(getVisibleCandidates(), searchFilters);
      setSearchResults(results);
      return { success: true, results };
    } catch (error) {
      console.error('Search error:', error);
      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
  };

  // Clearing filters shows all candidates again, like the initial load.
  const clearFilters = () => {
    setFilters(EMPTY_FILTERS);
    setSearchResults(filterCandidates(getVisibleCandidates(), EMPTY_FILTERS));
  };

  const getPopularSkills = () => {
    return [
      'React', 'Node.js', 'Python', 'JavaScript', 'TypeScript',
      'AWS', 'Docker', 'Kubernetes', 'MongoDB', 'PostgreSQL',
      'Figma', 'Adobe XD', 'Machine Learning', 'DevOps', 'Agile'
    ];
  };

  const getLocations = () => {
    return [
      'תל אביב', 'ירושלים', 'חיפה', 'רמת גן', 'פתח תקווה',
      'באר שבע', 'נתניה', 'רחובות', 'הרצליה', 'כפר סבא'
    ];
  };

  const value = {
    searchResults,
    loading,
    filters,
    searchCandidates,
    updateFilters,
    clearFilters,
    getPopularSkills,
    getLocations,
    totalResults: searchResults.length
  };

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  );
};

export default SearchContext;
