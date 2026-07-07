// This shell is identical to the Session 7 starter, because your finished
// Session 7 DestinationList is that exercise's answer. Paste in your Session 7
// component, or rebuild it; either way it is about 15 minutes of work you
// have already done once.
//
// As a reminder, the Session 7 version:
//
// TODO 1: Use useEffect to call api.listDestinations() once on mount.
// TODO 2: Model the request state as a discriminated union
//         (idle | loading | success | error) held in a single useState.
// TODO 3: Render a different UI for each branch of the union.
// TODO 4: On success, render the destinations using <Card> with correct keys.
// TODO 5: Add a 'Refresh' button that re-runs the fetch.
//
// For the mini-project you may prefer to move the fetching state up into
// App (milestone 2) so that the filter, the list, and the add form can all
// share it.

function DestinationList() {
    return (
        <section>
            <h2>Destinations</h2>
            <p>Nothing here yet. Bring your Session 7 work across.</p>
        </section>
    );
}

export default DestinationList;
