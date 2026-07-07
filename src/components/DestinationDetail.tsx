import type { Destination } from '../api';

// Session 8 reference: the detail panel. Renders the selected destination, or
// a friendly placeholder when nothing is selected.

interface DestinationDetailProps {
    destination: Destination | null;
}

function DestinationDetail({ destination }: DestinationDetailProps) {
    if (!destination) {
        return (
            <div className="detail">
                <p>Select a destination to see its details.</p>
            </div>
        );
    }

    return (
        <div className="detail">
            <img src={destination.imageUrl} alt={destination.name} />
            <h2>{destination.name}</h2>
            <p>Phase: {destination.phase}</p>
        </div>
    );
}

export default DestinationDetail;
