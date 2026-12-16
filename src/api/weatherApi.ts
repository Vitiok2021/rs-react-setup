import type { GeocodingResult, Units, GeocodingResponse, ForecastResponse } from '../types/weather';

export const geocodingApi = async (
  city: string,
  signal?: AbortSignal,
): Promise<GeocodingResult> => {
  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    { signal },
  );
  if (!response.ok) {
    throw new Error('Збій сервера');
  }
  const data: GeocodingResponse = await response.json();
  if (!data.results || data.results.length === 0) {
    throw new Error('Міста не знайдено');
  }
  return data.results[0];
};

export const forecastApi = async (
  latitude: number,
  longitude: number,
  units: Units,
  signal?: AbortSignal,
): Promise<ForecastResponse> => {
  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${units === 'imperial' ? 'fahrenheit' : 'celsius'}`,
    { signal },
  );
  if (!response.ok) {
    throw new Error('Збій сервера');
  }
  const data: ForecastResponse = await response.json();
  if (!data.current) {
    throw new Error('Не вдалося отримати дані погоди');
  }
  return data;
};
