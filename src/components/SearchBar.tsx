import { useState, type SubmitEvent } from 'react';
import type { Units } from '../types/weather';

export interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
  isLoading?: boolean;
}

const SearchBar = ({ onSearch, isLoading = false }: SearchBarProps) => {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (e: SubmitEvent) => {
    e.preventDefault();
    if (city.trim() !== '') {
      onSearch(city.trim(), units);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        placeholder="Enter city..."
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <select value={units} onChange={(e) => setUnits(e.target.value as Units)}>
        <option value="metric">Metric</option>
        <option value="imperial">Imperial</option>
      </select>
      <button type="submit" disabled={isLoading}>
        Send
      </button>
    </form>
  );
};

export default SearchBar;
