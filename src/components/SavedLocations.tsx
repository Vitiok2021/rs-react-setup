import type { SavedLocation } from '../types/weather';
import { getWeatherCondition } from '../utils/weatherCode';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
}
const SavedLocations = ({ locations, onRemove }: SavedLocationsProps) => {
  if (locations.length === 0) {
    return <p>Your locations list is empty...</p>;
  }
  return (
    <ul className="saved-list">
      {locations.map((location) => {
        const condition = getWeatherCondition(location.weather?.code);
        return (
          <li key={location.id} className="saved-card">
            <h3>{location.name}</h3>
            <p>
              {condition.icon} {condition.label}
            </p>
            <p>
              Temperature: {location.weather?.tempC} {location.units === 'imperial' ? '°F' : '°C'}
            </p>
            <button type="button" onClick={() => onRemove(location.id)}>
              Remove
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default SavedLocations;
