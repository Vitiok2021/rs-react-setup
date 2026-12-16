import { useEffect } from 'react';
import type { SavedLocation } from '../types/weather';
import { getWeatherCondition } from '../utils/weatherCode';
import { forecastApi } from '../api/weatherApi';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onUpdate: (location: SavedLocation) => void;
}

const SavedLocationItem = ({ location, onRemove, onUpdate }: SavedLocationItemProps) => {
  const { id, name, latitude, longitude, units, weather, status } = location;
  const condition = getWeatherCondition(weather?.code);

  useEffect(() => {
    if (status !== 'loading') return;
    const controller = new AbortController();
    const fetchUpdatedWeather = async () => {
      try {
        const data = await forecastApi(latitude, longitude, units, controller.signal);

        onUpdate({
          status: 'success',
          id: id,
          name: name,
          latitude: latitude,
          longitude: longitude,
          units: units,
          error: undefined,
          weather: {
            tempC: data.current.temperature_2m,
            code: data.current.weather_code,
            fetchedAt: Date.now(),
          },
        });
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
        const errorMessage = err instanceof Error ? err.message : 'Failed to refresh';
        onUpdate({
          id,
          name,
          latitude,
          longitude,
          units,
          weather,
          status: 'error',
          error: errorMessage,
        });
      }
    };
    fetchUpdatedWeather();
    return () => controller.abort();
  }, [status, id, name, latitude, longitude, units, weather, onUpdate]);

  return (
    <li className="saved-card">
      <h3>{location.name}</h3>
      <p>
        {condition.icon} {condition.label}
      </p>
      <p>
        Temperature: {location.weather?.tempC} {location.units === 'imperial' ? '°F' : '°C'}
      </p>
      {location.error && <p>{location.error}</p>}
      <div className="saved-list__actions">
        <button className="saved-list__remove" type="button" onClick={() => onRemove(location.id)}>
          Remove
        </button>
        <button
          disabled={location.status === 'loading'}
          className="saved-list__refresh"
          type="button"
          onClick={() => onUpdate({ ...location, status: 'loading', error: undefined })}
        >
          {location.status === 'loading' ? 'Updating...' : 'Refresh'}
        </button>
      </div>
    </li>
  );
};

export default SavedLocationItem;
