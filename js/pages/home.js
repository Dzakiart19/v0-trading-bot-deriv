// Ensure the global pages object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.pages = window.DramainAja.pages || {};

/**
 * Renders the Home page.
 */
/**
 * Fetches and parses data for a single platform.
 * @param {object} platformConfig - The configuration object for the platform.
 * @returns {Promise<object[]>} A promise that resolves to an array of normalized drama objects.
 */
async function fetchAndParsePlatform(platformConfig) {
    const homeUrl = `${platformConfig.baseUrl}${platformConfig.endpoints.home}`;
    try {
        const rawData = await DramainAja.api.get(homeUrl);
        // The parser function is dynamically selected based on the platform config
        const parser = DramainAja.parsers[platformConfig.parser];

        // API responses have different structures (e.g., some have a 'data' key)
        const dataToParse = rawData.data || rawData;

        if (typeof parser === 'function') {
            return parser(dataToParse, 'home');
        } else {
            console.warn(`Parser for ${platformConfig.name} not found.`);
            return [];
        }
    } catch (error) {
        console.error(`Failed to fetch or parse data for ${platformConfig.name}:`, error);
        return []; // Return an empty array on error to not break the page
    }
}


/**
 * Renders the Home page by aggregating data from multiple platforms.
 */
async function renderHomePage() {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = '<h1>Loading...</h1>';

    try {
        const currentPlatform = DramainAja.state.get('ui.currentPlatform');
        let platformsToFetch;

        if (currentPlatform === 'all') {
            // Fetch from the first 3 platforms for the main page
            platformsToFetch = [API_CONFIG.radreel, API_CONFIG.flick, API_CONFIG.dotdrama];
        } else {
            platformsToFetch = [API_CONFIG[currentPlatform]];
        }

        // Fetch from all selected platforms in parallel
        const results = await Promise.all(platformsToFetch.map(fetchAndParsePlatform));

        // Flatten the array of arrays into a single array of dramas
        const allDramas = results.flat();

        if (!allDramas || allDramas.length === 0) {
            appContainer.innerHTML = '<h1>No dramas found.</h1>';
            return;
        }

        // Render the dramas
        const dramaList = allDramas.map(drama => `
            <div class="drama-card" data-id="${drama.id}">
                <img src="${drama.cover}" alt="${drama.title}" />
                <h3>${drama.title}</h3>
                <span class="platform-badge">${drama.platform}</span>
            </div>
        `).join('');

        appContainer.innerHTML = `
            <div class="home-page">
                <h2>All Dramas</h2>
                <div class="drama-grid">
                    ${dramaList}
                </div>
            </div>
        `;

        // Add event listeners to the cards
        document.querySelectorAll('.drama-card').forEach(card => {
            card.addEventListener('click', () => {
                window.location.hash = `#/drama/${card.dataset.id}`;
            });
        });

    } catch (error) {
        console.error('Failed to render home page:', error);
        appContainer.innerHTML = '<h1>Error loading dramas. Please try again later.</h1>';
    }
}

window.DramainAja.pages.home = renderHomePage;
