import { useEffect, useState } from 'react';
import { api, type Destination } from './api';
import DestinationList from './components/DestinationList';
import DestinationDetail from './components/DestinationDetail';
import AddDestinationForm from './components/AddDestinationForm';
import FilterBar, { type PhaseFilter } from './components/FilterBar';

// Session 8 reference: the travel bucket list. App is the single source of
// truth — it owns the fetched data, the filter state, and the selection, and
// passes them down to presentational children.
type RequestState =
    | { status: 'loading' }
    | { status: 'success'; destinations: Destination[] }
    | { status: 'error'; message: string };

function App() {
    const [request, setRequest] = useState<RequestState>({ status: 'loading' });
    const [search, setSearch] = useState('');
    const [phase, setPhase] = useState<PhaseFilter>('all');
    const [selectedId, setSelectedId] = useState<string | null>(null);

    useEffect(() => {
        let active = true;
        api.listDestinations()
            .then((destinations) => {
                if (active) setRequest({ status: 'success', destinations });
            })
            .catch((error) => {
                if (active)
                    setRequest({
                        status: 'error',
                        message:
                            error instanceof Error
                                ? error.message
                                : 'Unknown error',
                    });
            });
        return () => {
            active = false;
        };
    }, []);

    const destinations =
        request.status === 'success' ? request.destinations : [];

    const filtered = destinations.filter((destination) => {
        const matchesPhase = phase === 'all' || destination.phase === phase;
        const matchesSearch = destination.name
            .toLowerCase()
            .includes(search.toLowerCase());
        return matchesPhase && matchesSearch;
    });

    const selected =
        destinations.find((destination) => destination.id === selectedId) ??
        null;

    function toggleSelected(id: string) {
        setSelectedId((current) => (current === id ? null : id));
    }

    function handleAdd(destination: Destination) {
        setRequest((current) =>
            current.status === 'success'
                ? {
                      status: 'success',
                      destinations: [...current.destinations, destination],
                  }
                : current,
        );
    }

    return (
        <div>
            <h1>Travel bucket list</h1>
            <section aria-label="Filter">
                <FilterBar
                    search={search}
                    phase={phase}
                    onSearchChange={setSearch}
                    onPhaseChange={setPhase}
                />
            </section>
            <section aria-label="Results">
                {request.status === 'loading' && <p>Loading…</p>}
                {request.status === 'error' && (
                    <p className="error">
                        Something went wrong: {request.message}
                    </p>
                )}
                {request.status === 'success' && (
                    <DestinationList
                        destinations={filtered}
                        selectedId={selectedId}
                        onSelect={toggleSelected}
                    />
                )}
                <AddDestinationForm onAdd={handleAdd} />
            </section>
            <section aria-label="Detail">
                <DestinationDetail destination={selected} />
            </section>
        </div>
    );
}

export default App;
