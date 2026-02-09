const FILTERS = ['all', 'active', 'completed'];

export default function FilterBar({ filter, onChange }) {
  return (
    <nav className="filter-bar" aria-label="Filter todos">
      {FILTERS.map((f) => (
        <button
          key={f}
          className={`filter-bar__btn${filter === f ? ' filter-bar__btn--active' : ''}`}
          onClick={() => onChange(f)}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </nav>
  );
}
