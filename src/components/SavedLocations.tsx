import type { SavedLocation } from '../types/weather';
import SavedLocationItem from './SavedLocationItem';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onUpdate: (location: SavedLocation) => void;
}
const SavedLocations = ({ locations, onRemove, onUpdate }: SavedLocationsProps) => {
  if (locations.length === 0) {
    return <p>Your locations list is empty...</p>;
  }
  return (
    <ul className="saved-list">
      {locations.map((location) => {
        return (
          <SavedLocationItem
            key={location.id}
            location={location}
            onRemove={onRemove}
            onUpdate={onUpdate}
          />
        );
      })}
    </ul>
  );
};

export default SavedLocations;
