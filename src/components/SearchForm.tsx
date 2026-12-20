import { useState } from 'react';

export interface SearchFormProps {
  initialValue: string;
  onSearch: (param: string) => void;
}

export function SearchForm({ initialValue, onSearch }: SearchFormProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(value.trim());
      }}
    >
      <input
        placeholder="Search characters"
        aria-label="Search characters"
        type="search"
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
