import { useState } from 'react';
import SearchBar from './components/SearchBar';
import type { Units } from './types/weather';
import WeatherCard from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
import './App.css';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [searchQuery, setSearchQuery] = useState<{ city: string; units: Units } | null>(null);

  const { isLoading, error, weatherData } = useWeather(searchQuery);

  const handleSearch = (city: string, units: Units) => {
    setSearchQuery({ city, units });
  };
  return (
    <div className="dashboard">
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      {isLoading && <p className="status-loading">Завантаження...</p>}
      {error && <p className="status-error">Помилка {error}</p>}
      {weatherData && <WeatherCard location={weatherData} />}
    </div>
  );
}
