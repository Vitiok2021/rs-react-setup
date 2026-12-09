import SearchBar from './components/SearchBar';
import type { Units } from './types/weather';
/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const handleSearch = (city: string, units: Units) => {
    console.log(city, units);
  };
  return (
    <>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
    </>
  );
}
