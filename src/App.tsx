// Mini-project: the travel bucket list (Session 8, Parts 5 and 6).
//
// Milestone 1 is done for you: the top-level regions are scaffolded below.
//
// TODO Milestone 2: fetch destinations on mount through
//      api.listDestinations() with the discriminated-union request state.
//      Your Session 7 DestinationList does exactly this; paste it in or
//      rebuild it.
// TODO Milestone 3: render the list with correct keys and the <Card> from
//      earlier sessions.
// TODO Milestone 4: wire <FilterBar> (search + phase) with lifted state and
//      filter the results client-side. The state lives here, in App.
// TODO Milestone 5: clicking a card selects it; <DestinationDetail> renders
//      the selected destination. Clicking the selected card again clears the
//      selection.
// TODO Milestone 6: a controlled <AddDestinationForm> that calls
//      api.addDestination(...) and shows the new destination in the list
//      without refetching.
// TODO Milestone 7: polish. Disable the submit while the request is in
//      flight, show a friendly error on failure, clear the form on success.

function App() {
    return (
        <div>
            <h1>Travel bucket list</h1>
            <section aria-label="Filter">
                {/* The filter bar goes here (milestone 4). */}
            </section>
            <section aria-label="Results">
                {/* The fetched, filtered list of destinations goes here
                    (milestones 2, 3 and 6). */}
            </section>
            <section aria-label="Detail">
                {/* The selected destination's detail panel goes here
                    (milestone 5). */}
            </section>
        </div>
    );
}

export default App;
