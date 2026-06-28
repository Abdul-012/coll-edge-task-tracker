import { ArrowDownAZ, ArrowUpAZ, Filter, Search } from 'lucide-react';
import { priorityOptions, sortOptions, statusOptions } from '../utils/taskUtils';

function TaskFilters({ filters, setFilters }) {
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <section className="filters" aria-label="Task filters">
      <label className="search-field">
        <Search aria-hidden="true" />
        <input
          type="search"
          placeholder="Search tasks"
          value={filters.search}
          onChange={(event) => updateFilter('search', event.target.value)}
        />
      </label>

      <div className="filter-row">
        <label>
          <Filter aria-hidden="true" />
          <select value={filters.status} onChange={(event) => updateFilter('status', event.target.value)}>
            <option value="">All statuses</option>
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <Filter aria-hidden="true" />
          <select value={filters.priority} onChange={(event) => updateFilter('priority', event.target.value)}>
            <option value="">All priorities</option>
            {priorityOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          <ArrowDownAZ aria-hidden="true" />
          <select value={filters.sortBy} onChange={(event) => updateFilter('sortBy', event.target.value)}>
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <button
          className="icon-button"
          type="button"
          aria-label="Toggle sort order"
          title="Toggle sort order"
          onClick={() => updateFilter('sortOrder', filters.sortOrder === 'asc' ? 'desc' : 'asc')}
        >
          {filters.sortOrder === 'asc' ? <ArrowUpAZ aria-hidden="true" /> : <ArrowDownAZ aria-hidden="true" />}
        </button>
      </div>
    </section>
  );
}

export default TaskFilters;
