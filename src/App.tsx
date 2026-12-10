import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import type { SavedLocation, Units } from './types/weather';
import { geocodingApi, forecastApi } from './api/weatherApi';
import WeatherCard from './components/WeatherCard';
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

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [weatherData, setWeatherData] = useState<SavedLocation | null>(null);

  useEffect(() => {
    if (searchQuery === null) return;

    const getWeather = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const location = await geocodingApi(searchQuery.city);
        const forecast = await forecastApi(
          location.latitude,
          location.longitude,
          searchQuery.units,
        );
        setWeatherData({
          id: String(location.id),
          name: location.name,
          latitude: location.latitude,
          longitude: location.longitude,
          units: searchQuery.units,
          weather: {
            tempC: forecast.current.temperature_2m,
            code: forecast.current.weather_code,
            fetchedAt: Date.now(),
          },
          status: 'success',
        });
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Unknown error');
        }
      } finally {
        setIsLoading(false);
      }
    };
    getWeather();
  }, [searchQuery]);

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
