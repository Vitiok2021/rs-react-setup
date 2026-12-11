import type { SavedLocation } from '../types/weather';
import { getWeatherCondition } from '../utils/weatherCode';
interface WeatherCardProps {
  location: SavedLocation;
  onSave: () => void;
}

const WeatherCard = ({ location, onSave }: WeatherCardProps) => {
  const condition = getWeatherCondition(location.weather?.code);
  return (
    <div className="weather-card">
      <h2>{location.name}</h2>
      <p>
        {condition.icon} {condition.label}
      </p>
      <p>
        Temperature: {location.weather?.tempC} {location.units === 'imperial' ? '°F' : '°C'}
      </p>
      <button type="button" onClick={onSave}>
        Save
      </button>
    </div>
  );
};

export default WeatherCard;
