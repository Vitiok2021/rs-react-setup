export type Units = 'metric' | 'imperial';
export type Status = 'idle' | 'loading' | 'success' | 'error';

export interface SavedLocation {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: Units;
  weather?: { tempC: number; code: number; fetchedAt: number };
  status: Status;
  error?: string;
}

export interface GeocodingResult {
  id: number;
  name: string;
  country?: string;
  latitude: number;
  longitude: number;
}
export interface GeocodingResponse {
  results?: GeocodingResult[];
}

export interface ForecastResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
  };
}
