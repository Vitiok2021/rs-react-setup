import type { SavedLocation } from '../types/weather';
interface WeatherCardProps {
  location: SavedLocation;
}

const WeatherCard = ({ location }: WeatherCardProps) => {
  return (
    <div className="weather-card">
      <h2>{location.name}</h2>
      <p>
        Temperature: {location.weather?.tempC} {location.units === 'imperial' ? '°F' : '°C'}
      </p>
    </div>
  );
};

export default WeatherCard;
