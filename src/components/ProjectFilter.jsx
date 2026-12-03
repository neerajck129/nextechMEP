export default function ProjectFilter({ categories, active, onChange }) {
  return (
    <div className="filter-wrap">
      <div className="filter-bar" role="group" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`filter-btn ${c === active ? 'is-active' : ''}`}
            aria-pressed={c === active}
            onClick={() => onChange(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}
