import { Link, useLocation, useParams } from 'react-router';
import { useCharacterDetails } from '../hooks/useCharacterDetails';

export function CharacterDetailsPage() {
  const { id } = useParams();
  const { search } = useLocation();
  const { character, isLoading, error } = useCharacterDetails(id ?? '');

  return (
    <aside className="details-panel">
      <Link to={'/' + search} aria-label="Close details" className="details-panel__close">
        Close
      </Link>
      {isLoading ? (
        <p>Loading character details...</p>
      ) : error || !character ? (
        <p>{error ?? 'Character not found'}</p>
      ) : (
        <>
          <h2 className="details-panel__title">{character.name}</h2>
          <img src={character.image} alt={character.name} className="details-panel__image" />
          <p className="details-panel__meta">Status: {character.status}</p>
          <p className="details-panel__meta">Species: {character.species}</p>
          <p className="details-panel__meta">Gender: {character.gender}</p>
          <p className="details-panel__meta">Origin: {character.origin.name}</p>
          <p className="details-panel__meta">Location: {character.location.name}</p>
          <p className="details-panel__meta">Episodes: {character.episode.length}</p>
        </>
      )}
    </aside>
  );
}
