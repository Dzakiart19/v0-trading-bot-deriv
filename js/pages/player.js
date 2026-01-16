// Ensure the global pages object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.pages = window.DramainAja.pages || {};

/**
 * Renders the Video Player page.
 * @param {string[]} params - The parameters from the URL (e.g., ['radreel-VYmk', '1']).
 */
async function renderPlayerPage(params) {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = '<h1>Loading...</h1>';

    try {
        const [platformAndId, episode] = params;
        const [platform, id] = platformAndId.split('-');

        const platformConfig = API_CONFIG[platform];

        if (!platformConfig) {
            appContainer.innerHTML = '<h1>Invalid platform.</h1>';
            return;
        }

        const playUrl = `${platformConfig.baseUrl}${platformConfig.endpoints.play
            .replace('{id}', id)
            .replace('{ep}', episode)}`;

        const rawData = await DramainAja.api.get(playUrl);

        // Dynamically select the parser based on the platform
        const parser = DramainAja.parsers[platformConfig.parser];
        if (typeof parser !== 'function') {
            appContainer.innerHTML = `<h1>Parser not found for ${platform}.</h1>`;
            return;
        }

        const videoData = parser(rawData.data || rawData, 'play');

        if (!videoData || !videoData.videoUrl) {
            appContainer.innerHTML = '<h1>Video not found.</h1>';
            return;
        }

        appContainer.innerHTML = `
            <div class="player-page">
                <h2>${videoData.title} - Episode ${videoData.episode}</h2>
                <div class="video-container">
                    <video id="main-video" controls autoplay src="${videoData.videoUrl}"></video>
                </div>
                <button id="next-episode-btn">Next Episode</button>
            </div>
        `;

        const nextEpisode = parseInt(episode) + 1;
        document.getElementById('next-episode-btn').addEventListener('click', () => {
            window.location.hash = `#/play/${platform}-${id}/episode/${nextEpisode}`;
        });

    } catch (error) {
        console.error('Failed to render player page:', error);
        appContainer.innerHTML = '<h1>Error loading video.</h1>';
    }
}

/**
 * Renders the player directly with a video URL.
 * @param {string} videoUrl - The direct URL of the video to play.
 * @param {string} title - The title of the drama.
 * @param {string} episode - The episode number.
 */
function playDirect(videoUrl, title, episode) {
    const appContainer = document.getElementById('app');
    appContainer.innerHTML = `
        <div class="player-page">
            <h2>${title} - Episode ${episode}</h2>
            <div class="video-container">
                <video id="main-video" controls autoplay src="${videoUrl}"></video>
            </div>
            <button onclick="window.history.back()">Back to Episodes</button>
        </div>
    `;
}

window.DramainAja.pages.player = renderPlayerPage;
window.DramainAja.pages.playDirect = playDirect;
