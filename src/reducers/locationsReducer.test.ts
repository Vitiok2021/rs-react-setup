import { locationsReducer } from './locationsReducer';
import type { SavedLocation } from '../types/weather';

const mockLocation: SavedLocation = {
  id: '1',
  name: 'Lutsk',
  latitude: 50.75,
  longitude: 25.34,
  units: 'metric',
  status: 'idle',
};

describe('locationsReducer', () => {
  it('adds a location', () => {
    const result = locationsReducer([], { type: 'ADD_LOCATION', payload: mockLocation });

    expect(result).toEqual([mockLocation]);
  });

  it('ignores duplicate', () => {
    const result = locationsReducer([mockLocation], {
      type: 'ADD_LOCATION',
      payload: mockLocation,
    });
    expect(result).toHaveLength(1);
  });
  it('updates a location', () => {
    const result = locationsReducer([mockLocation], {
      type: 'UPDATE_LOCATION',
      payload: { ...mockLocation, status: 'success' },
    });
    expect(result[0]?.status).toBe('success');
  });
  it('removes a location', () => {
    const result = locationsReducer([mockLocation], { type: 'REMOVE_LOCATION', payload: '1' });
    expect(result).toEqual([]);
  });
});
