import { MagnifyingGlassIcon, Cross2Icon } from '@radix-ui/react-icons';
import './SearchBar.css';

export function SearchBar({ value, onChange, placeholder = 'Search classic films, directors...' }) {
  return (
    <div className="rf-search-bar">
      <MagnifyingGlassIcon className="rf-search-icon" width={18} height={18} />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
      />
      {value && (
        <button
          type="button"
          className="rf-search-clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <Cross2Icon width={14} height={14} />
        </button>
      )}
    </div>
  );
}
