// Ensure the global pages object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.pages = window.DramainAja.pages || {};

/**
 * Renders the Drama Detail page.
 * @param {string[]} params - The parameters from the URL (e.g., ['radreel', 'VYmk']).
 */
async function renderDetailPage(params) {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = '<h1>Loading...</h1>';

    try {
        const [platform, id] = params;
        const platformConfig = API_CONFIG[platform];

        if (!platformConfig) {
            appContainer.innerHTML = '<h1>Invalid platform.</h1>';
            return;
        }

        const detailUrl = `${platformConfig.baseUrl}${platformConfig.endpoints.detail.replace('{id}', id)}`;
        const rawData = await DramainAja.api.get(detailUrl);

        const dataToParse = rawData.data || rawData;

        // Fetch separate episodes if needed (e.g., RadReel)
        if (platformConfig.endpoints.episodes) {
            const episodesUrl = `${platformConfig.baseUrl}${platformConfig.endpoints.episodes.replace('{id}', id)}`;
            const rawEpisodesData = await DramainAja.api.get(episodesUrl);
            // Attach the episodes data to the main data object
            dataToParse.episodes = rawEpisodesData.data || rawEpisodesData;
        }

        // Select the correct parser dynamically
        const parser = DramainAja.parsers[platformConfig.parser];
        if (typeof parser !== 'function') {
            appContainer.innerHTML = `<h1>Parser not found for ${platform}.</h1>`;
            return;
        }

        const drama = parser(dataToParse, 'detail');

        if (!drama) {
            appContainer.innerHTML = '<h1>Drama not found.</h1>';
            return;
        }

        const episodeList = drama.episodes.map(ep => {
             // For platforms with direct video URLs like FlickReels, we can play directly
            const link = ep.videoUrl
                ? `javascript:DramainAja.pages.playDirect('${ep.videoUrl}', '${drama.title}', '${ep.episode}')`
                : `#/play/${platform}-${id}/episode/${ep.episode}`;
            return `
                <li class="episode-item" data-episode="${ep.episode}">
                    <a href="${link}">
                        Episode ${ep.episode}: ${ep.title || `Episode ${ep.episode}`}
                    </a>
                </li>`;
        }).join('');

        appContainer.innerHTML = `
            <div class="detail-page">
                <div class="detail-hero">
                    <img src="${drama.cover}" alt="${drama.title}" />
                    <div class="detail-info">
                        <h2>${drama.title}</h2>
                        <p>${drama.description || ''}</p>
                        <span>Total Episodes: ${drama.totalEpisodes}</span>
                    </div>
                </div>
                <div class.episode-list">
                    <h3>Episodes</h3>
                    <ul>${episodeList}</ul>
                </div>
            </div>
        `;
    } catch (error) {
        console.error('Failed to render detail page:', error);
        appContainer.innerHTML = '<h1>Error loading drama details.</h1>';
    }
}


window.DramainAja.pages.detail = renderDetailPage;
