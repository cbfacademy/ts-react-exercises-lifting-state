import { useState, type FormEvent } from 'react';
import { api, type Destination } from '../api';

// Session 8 reference: a controlled add form. On success it reports the new
// destination up to App (which inserts it without refetching) and clears.

interface AddDestinationFormProps {
    onAdd: (destination: Destination) => void;
}

function AddDestinationForm({ onAdd }: AddDestinationFormProps) {
    const [name, setName] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [phase, setPhase] = useState<Destination['phase']>('dreaming');
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function handleSubmit(event: FormEvent) {
        event.preventDefault();
        setSubmitting(true);
        setError(null);
        api.addDestination({ name, imageUrl, phase })
            .then((created) => {
                onAdd(created);
                setName('');
                setImageUrl('');
                setPhase('dreaming');
            })
            .catch((err) => {
                setError(err instanceof Error ? err.message : 'Unknown error');
            })
            .finally(() => setSubmitting(false));
    }

    return (
        <form onSubmit={handleSubmit}>
            <label>
                Name
                <input
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                />
            </label>
            <label>
                Image URL
                <input
                    value={imageUrl}
                    onChange={(event) => setImageUrl(event.target.value)}
                />
            </label>
            <label>
                Phase
                <select
                    value={phase}
                    onChange={(event) =>
                        setPhase(event.target.value as Destination['phase'])
                    }
                >
                    <option value="dreaming">Dreaming</option>
                    <option value="planned">Planned</option>
                    <option value="visited">Visited</option>
                </select>
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit" disabled={submitting}>
                Add destination
            </button>
        </form>
    );
}

export default AddDestinationForm;
