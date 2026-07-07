import type { Destination } from '../api';

// Session 8 reference: the filter bar. It owns no state — the values come down
// as props from App and every change is reported back up through a callback.
export type PhaseFilter = 'all' | Destination['phase'];

interface FilterBarProps {
    search: string;
    phase: PhaseFilter;
    onSearchChange: (value: string) => void;
    onPhaseChange: (value: PhaseFilter) => void;
}

function FilterBar({
    search,
    phase,
    onSearchChange,
    onPhaseChange,
}: FilterBarProps) {
    return (
        <div className="filter-bar">
            <label>
                Search
                <input
                    value={search}
                    onChange={(event) => onSearchChange(event.target.value)}
                />
            </label>
            <label>
                Phase
                <select
                    value={phase}
                    onChange={(event) =>
                        onPhaseChange(event.target.value as PhaseFilter)
                    }
                >
                    <option value="all">All</option>
                    <option value="dreaming">Dreaming</option>
                    <option value="planned">Planned</option>
                    <option value="visited">Visited</option>
                </select>
            </label>
        </div>
    );
}

export default FilterBar;
