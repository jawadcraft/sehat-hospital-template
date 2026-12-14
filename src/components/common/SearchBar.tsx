import { Search, X } from 'lucide-react';

interface SearchBarProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  label?: string;
  hideLabel?: boolean;
  onClear?: () => void;
}

export function SearchBar({
  id,
  value,
  onChange,
  placeholder = 'Search by name, condition or keyword',
  label = 'Search',
  hideLabel = false,
  onClear,
}: SearchBarProps) {
  return (
    <div className={`search-bar${hideLabel ? ' search-bar--compact' : ''}`}>
      <label htmlFor={id} className={hideLabel ? 'sr-only' : 'field-label'}>
        {label}
      </label>
      <div className="search-bar__control">
        <Search size={18} aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
        />
        {value ? (
          <button
            type="button"
            className="search-bar__clear"
            onClick={() => {
              onChange('');
              onClear?.();
            }}
            aria-label="Clear search"
          >
            <X size={16} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
