import type { SavedLocation } from '../types/weather';

export type LocationAction =
  | { type: 'ADD_LOCATION'; payload: SavedLocation }
  | { type: 'REMOVE_LOCATION'; payload: string }
  | { type: 'UPDATE_LOCATION'; payload: SavedLocation };

export function locationsReducer(state: SavedLocation[], action: LocationAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD_LOCATION':
      if (state.some((el) => el.id === action.payload.id)) {
        return state;
      }
      return [...state, action.payload];
    case 'REMOVE_LOCATION':
      return state.filter((el) => el.id !== action.payload);
    case 'UPDATE_LOCATION':
      return state.map((el) => {
        if (el.id === action.payload.id) {
          return action.payload;
        }
        return el;
      });
    default:
      return state;
  }
}
