import { useReducer, useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import type { Units, SavedLocation } from './types/weather';
import WeatherCard from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
import { locationsReducer } from './reducers/locationsReducer';
import SavedLocations from './components/SavedLocations';
import { useLocalStorage } from './hooks/useLocalStorage';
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
  const [isCrashed, setIsCrashed] = useState(false);

  const [searchQuery, setSearchQuery] = useState<{ city: string; units: Units } | null>(null);

  const { isLoading, error, weatherData } = useWeather(searchQuery);

  const [persistedLocations, setPersistedLocations] = useLocalStorage<SavedLocation[]>(
    'saved_locations',
    [],
  );

  const [savedLocations, dispatch] = useReducer(locationsReducer, persistedLocations);

  useEffect(() => {
    setPersistedLocations(savedLocations);
  }, [savedLocations, setPersistedLocations]);

  const handleSearch = (city: string, units: Units) => {
    setSearchQuery({ city, units });
  };

  const handleSaveLocation = () => {
    if (!weatherData) return;
    dispatch({ type: 'ADD_LOCATION', payload: weatherData });
  };

  const handleUpdateLocation = useCallback((updatedLocation: SavedLocation) => {
    dispatch({ type: 'UPDATE_LOCATION', payload: updatedLocation });
  }, []);

  const handleRemoveLocation = (id: string) => {
    dispatch({ type: 'REMOVE_LOCATION', payload: id });
  };

  if (isCrashed) {
    throw new Error('Something went wrong in the Weather Dashboard');
  }

  return (
    <div className="dashboard">
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} isLoading={isLoading} />
      {isLoading && <p className="status-loading">Loading...</p>}
      {error && <p className="status-error">Error: {error}</p>}
      {weatherData && <WeatherCard location={weatherData} onSave={handleSaveLocation} />}
      <SavedLocations
        locations={savedLocations}
        onRemove={handleRemoveLocation}
        onUpdate={handleUpdateLocation}
      />
      <button className="test-error-btn" type="button" onClick={() => setIsCrashed(true)}>
        Test Error
      </button>
    </div>
  );
}
