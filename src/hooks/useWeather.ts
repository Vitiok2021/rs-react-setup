import { useState, useEffect } from 'react';
import type { SavedLocation, Units } from '../types/weather';
import { geocodingApi, forecastApi } from '../api/weatherApi';

export function useWeather(searchQuery: { city: string; units: Units } | null) {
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

  return { isLoading, error, weatherData };
}
