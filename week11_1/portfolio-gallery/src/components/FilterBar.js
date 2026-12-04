function FilterBar({ technologies, activeFilter, onFilterChange }) {
  return (
    <nav className="filter-bar" aria-label="Filter projects by technology">
      {technologies.map((technology) => (
        <button
          type="button"
          key={technology}
          className={`filter-button${activeFilter === technology ? ' active' : ''}`}
          aria-pressed={activeFilter === technology}
          onClick={() => onFilterChange(technology)}
        >
          {technology}
        </button>
      ))}
    </nav>
  );
}

export default FilterBar;
