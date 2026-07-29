// Ensure the global pages object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.pages = window.DramainAja.pages || {};

/**
 * Renders the Search Results page.
 * @param {string[]} params - The parameters from the URL (e.g., ['?q=love']).
 */
async function renderSearchPage(params) {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = '<h1>Searching...</h1>';

    // TODO: Implement search across multiple platforms that support it.
    // Currently, only NetShort is implemented.
    try {
        const queryParam = window.location.hash.split('?q=')[1] || '';
        const query = decodeURIComponent(queryParam);

        if (query.length < 3) {
            appContainer.innerHTML = '<h1>Please enter at least 3 characters to search.</h1>';
            return;
        }

        const netshortConfig = API_CONFIG.netshort;
        const searchUrl = `${netshortConfig.baseUrl}${netshortConfig.endpoints.search.replace('{query}', query)}`;

        const rawData = await DramainAja.api.get(searchUrl);
        const dramas = DramainAja.parsers.parseNetShort(rawData.data, 'search');

        if (!dramas || dramas.length === 0) {
            appContainer.innerHTML = `<h1>No results found for "${query}".</h1>`;
            return;
        }

        const dramaList = dramas.map(drama => `
            <div class="drama-card" data-id="${drama.id}">
                <img src="${drama.cover}" alt="${drama.title}" />
                <h3>${drama.title}</h3>
                <span class="platform-badge">${drama.platform}</span>
            </div>
        `).join('');

        appContainer.innerHTML = `
            <div class="search-page">
                <h2>Search Results for "${query}"</h2>
                <div class="drama-grid">
                    ${dramaList}
                </div>
            </div>
        `;

        document.querySelectorAll('.drama-card').forEach(card => {
            card.addEventListener('click', () => {
                window.location.hash = `#/drama/${card.dataset.id}`;
            });
        });

    } catch (error) {
        console.error('Failed to render search page:', error);
        appContainer.innerHTML = '<h1>Error performing search.</h1>';
    }
}

window.DramainAja.pages.search = renderSearchPage;
