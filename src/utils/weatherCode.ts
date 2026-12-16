export function getWeatherCondition(code: number | undefined): { icon: string; label: string } {
  if (code === undefined) return { icon: '🌡️', label: 'Unknown' };
  if (code === 0) return { icon: '☀️', label: 'Clear sky' };
  if (code <= 3) return { icon: '☁️', label: 'Cloudy' };
  if (code === 45 || code === 48) return { icon: '🌫️', label: 'Fog' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return { icon: '🌧️', label: 'Rain' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86)
    return { icon: '❄️', label: 'Snow' };
  if (code >= 95) return { icon: '⛈️', label: 'Thunderstorm' };
  return { icon: '⛅', label: 'Partly cloudy' };
}
