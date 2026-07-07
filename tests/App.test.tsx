import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';

// Autograding for Session 8: the travel bucket-list mini-project.
// The exercise is open-ended, so these tests anchor on the parts the starter
// already fixes — the aria-labelled Filter / Results / Detail regions and the
// destination names — and grade the core pipeline with a mocked network:
//   list loads (m2/3) -> selection drives the detail panel (m5) -> search
//   filters the results (m4). The add-form (m6) is left to the human/agent
//   review, as its shape is student-defined.

const destinations = [
    {
        id: 'd01',
        name: 'Kyoto, Japan',
        imageUrl: '/destinations/kyoto.svg',
        phase: 'visited',
    },
    {
        id: 'd02',
        name: 'Lisbon, Portugal',
        imageUrl: '/destinations/lisbon.svg',
        phase: 'planned',
    },
    {
        id: 'd03',
        name: 'Banff, Canada',
        imageUrl: '/destinations/banff.svg',
        phase: 'dreaming',
    },
];

function okResponse(data: unknown) {
    return { ok: true, status: 200, statusText: 'OK', json: async () => data };
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
    fetchMock = vi.fn().mockResolvedValue(okResponse(destinations));
    globalThis.fetch = fetchMock as unknown as typeof fetch;
});

function results() {
    return screen.getByRole('region', { name: /results/i });
}
function detail() {
    return screen.getByRole('region', { name: /detail/i });
}
function cardIn(region: HTMLElement, name: string): HTMLElement {
    const heading = within(region).getByRole('heading', { level: 2, name });
    const card = heading.closest('.card');
    if (!(card instanceof HTMLElement)) {
        throw new Error(`No .card element found for "${name}"`);
    }
    return card;
}

describe('session 8: travel bucket list', () => {
    it('loads and lists the destinations from the API', async () => {
        render(<App />);
        expect(await screen.findByText('Kyoto, Japan')).toBeInTheDocument();
        expect(
            within(results()).getByText('Lisbon, Portugal'),
        ).toBeInTheDocument();
        expect(
            within(results()).getByText('Banff, Canada'),
        ).toBeInTheDocument();
    });

    it('shows the selected destination in the detail panel', async () => {
        const user = userEvent.setup();
        render(<App />);
        await screen.findByText('Kyoto, Japan');

        await user.click(cardIn(results(), 'Kyoto, Japan'));

        expect(within(detail()).getByText(/Kyoto, Japan/)).toBeInTheDocument();
    });

    it('clears the detail panel when the selected card is clicked again', async () => {
        const user = userEvent.setup();
        render(<App />);
        await screen.findByText('Kyoto, Japan');

        await user.click(cardIn(results(), 'Kyoto, Japan'));
        expect(within(detail()).getByText(/Kyoto, Japan/)).toBeInTheDocument();

        await user.click(cardIn(results(), 'Kyoto, Japan'));
        expect(
            within(detail()).queryByText(/Kyoto, Japan/),
        ).not.toBeInTheDocument();
    });

    it('filters the results with the search box', async () => {
        const user = userEvent.setup();
        render(<App />);
        await screen.findByText('Kyoto, Japan');

        await user.type(
            screen.getByRole('textbox', { name: /search/i }),
            'Kyoto',
        );

        expect(within(results()).getByText('Kyoto, Japan')).toBeInTheDocument();
        expect(
            within(results()).queryByText('Lisbon, Portugal'),
        ).not.toBeInTheDocument();
    });
});
