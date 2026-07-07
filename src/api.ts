// The typed API client for Sessions 7 and 8. Components never call fetch
// directly: they import `api` and get typed promises back. The client owns
// the network contract; the components own the UI. The full story is in the
// api client contract reference doc.

export interface Destination {
    id: string;
    name: string;
    imageUrl: string;
    phase: 'dreaming' | 'planned' | 'visited';
}

export interface Api {
    listDestinations(): Promise<Destination[]>;
    getDestination(id: string): Promise<Destination | undefined>;
    addDestination(input: Omit<Destination, 'id'>): Promise<Destination>;
    updateDestination(
        id: string,
        patch: Partial<Omit<Destination, 'id'>>,
    ): Promise<Destination>;
    removeDestination(id: string): Promise<void>;
}

// ---------------------------------------------------------------------------
// OFFLINE FALLBACK SWITCH
//
// The default implementation talks to the mock API server, which you start
// in a second terminal with:
//
//     npm run api
//
// If you cannot reach the server at all (flaky venue wifi, locked-down
// network), set USE_MOCK to true and everything works against an in-memory
// copy of the same data instead. Adds and updates then persist only until
// you refresh the page.
// ---------------------------------------------------------------------------
const USE_MOCK = false;

const BASE_URL = 'http://localhost:3001';

function ensureOk(response: Response, doing: string): void {
    if (!response.ok) {
        throw new Error(
            `Failed to ${doing}: the server responded with ` +
                `${response.status} ${response.statusText}. ` +
                `Is the API server running? Start it with: npm run api`,
        );
    }
}

const httpApi: Api = {
    async listDestinations() {
        const response = await fetch(`${BASE_URL}/destinations`);
        ensureOk(response, 'list the destinations');
        return (await response.json()) as Destination[];
    },

    async getDestination(id) {
        const response = await fetch(`${BASE_URL}/destinations/${id}`);
        if (response.status === 404) {
            return undefined;
        }
        ensureOk(response, `get destination ${id}`);
        return (await response.json()) as Destination;
    },

    async addDestination(input) {
        // Ids are generated client-side so that httpApi and memoryApi
        // behave identically.
        const destination: Destination = { id: crypto.randomUUID(), ...input };
        const response = await fetch(`${BASE_URL}/destinations`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(destination),
        });
        ensureOk(response, `add destination ${input.name}`);
        return (await response.json()) as Destination;
    },

    async updateDestination(id, patch) {
        const response = await fetch(`${BASE_URL}/destinations/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(patch),
        });
        ensureOk(response, `update destination ${id}`);
        return (await response.json()) as Destination;
    },

    async removeDestination(id) {
        const response = await fetch(`${BASE_URL}/destinations/${id}`, {
            method: 'DELETE',
        });
        ensureOk(response, `remove destination ${id}`);
    },
};

// The same ten destinations as db.json. Changes made through memoryApi last
// only until the page is refreshed.
const seedDestinations: Destination[] = [
    {
        id: 'd01',
        name: 'Kyoto, Japan',
        imageUrl: '/destinations/kyoto.svg',
        phase: 'visited',
    },
    {
        id: 'd02',
        name: 'Reykjavik, Iceland',
        imageUrl: '/destinations/reykjavik.svg',
        phase: 'planned',
    },
    {
        id: 'd03',
        name: 'Marrakesh, Morocco',
        imageUrl: '/destinations/marrakesh.svg',
        phase: 'dreaming',
    },
    {
        id: 'd04',
        name: 'Queenstown, New Zealand',
        imageUrl: '/destinations/queenstown.svg',
        phase: 'visited',
    },
    {
        id: 'd05',
        name: 'Lisbon, Portugal',
        imageUrl: '/destinations/lisbon.svg',
        phase: 'planned',
    },
    {
        id: 'd06',
        name: 'Banff, Canada',
        imageUrl: '/destinations/banff.svg',
        phase: 'dreaming',
    },
    {
        id: 'd07',
        name: 'Hanoi, Vietnam',
        imageUrl: '/destinations/hanoi.svg',
        phase: 'planned',
    },
    {
        id: 'd08',
        name: 'Cusco, Peru',
        imageUrl: '/destinations/cusco.svg',
        phase: 'visited',
    },
    {
        id: 'd09',
        name: 'Cape Town, South Africa',
        imageUrl: '/destinations/capetown.svg',
        phase: 'dreaming',
    },
    {
        id: 'd10',
        name: 'Tromso, Norway',
        imageUrl: '/destinations/tromso.svg',
        phase: 'visited',
    },
];

let memoryDestinations: Destination[] = seedDestinations.map((destination) => ({
    ...destination,
}));

const memoryApi: Api = {
    async listDestinations() {
        return memoryDestinations.map((destination) => ({ ...destination }));
    },

    async getDestination(id) {
        const destination = memoryDestinations.find((d) => d.id === id);
        return destination ? { ...destination } : undefined;
    },

    async addDestination(input) {
        const destination: Destination = { id: crypto.randomUUID(), ...input };
        memoryDestinations = [...memoryDestinations, destination];
        return { ...destination };
    },

    async updateDestination(id, patch) {
        const existing = memoryDestinations.find((d) => d.id === id);
        if (!existing) {
            throw new Error(
                `Failed to update destination ${id}: no destination has that id`,
            );
        }
        const updated: Destination = { ...existing, ...patch };
        memoryDestinations = memoryDestinations.map((d) =>
            d.id === id ? updated : d,
        );
        return { ...updated };
    },

    async removeDestination(id) {
        memoryDestinations = memoryDestinations.filter((d) => d.id !== id);
    },
};

export const api: Api = USE_MOCK ? memoryApi : httpApi;
