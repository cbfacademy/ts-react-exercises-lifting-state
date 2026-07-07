import Card from './Card';
import type { Destination } from '../api';

// Session 8 reference: a presentational list. The data, selection, and click
// handler all come from App; this component just renders the cards.

interface DestinationListProps {
    destinations: Destination[];
    selectedId: string | null;
    onSelect: (id: string) => void;
}

function DestinationList({
    destinations,
    selectedId,
    onSelect,
}: DestinationListProps) {
    return (
        <div className="grid">
            {destinations.map((destination) => (
                <Card
                    key={destination.id}
                    title={destination.name}
                    selected={destination.id === selectedId}
                    onClick={() => onSelect(destination.id)}
                >
                    <img src={destination.imageUrl} alt={destination.name} />
                </Card>
            ))}
        </div>
    );
}

export default DestinationList;
