// Ensure the global parsers object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.parsers = window.DramainAja.parsers || {};

/**
 * Normalizes a single drama item from the FlickReels API.
 * @param {object} item - The raw drama item from the API.
 * @returns {object} A standardized drama object.
 */
function _normalizeFlickDrama(item) {
    return {
        id: `flick-${item.playlet_id}`,
        platform: 'flick',
        title: item.title,
        cover: item.cover_url || item.cover, // API uses both cover and cover_url
    };
}

/**
 * Parses API responses from the FlickReels platform.
 * @param {any} data - The raw data from the API.
 * @param {string} context - The context of the API call (e.g., 'home', 'detail').
 * @returns {any} The normalized data.
 */
window.DramainAja.parsers.parseFlick = function(data, context) {
    try {
        switch (context) {
            case 'home':
                // Assuming data is an object with a 'list' array
                if (!data || !Array.isArray(data.list)) {
                    console.error('FlickReels home data is not in the expected format:', data);
                    return [];
                }
                return data.list.map(_normalizeFlickDrama);

            case 'detail':
                // The detail response contains the main drama info and an episode list
                const dramaDetails = _normalizeFlickDrama(data);

                const episodes = data.list.map(ep => ({
                    episode: ep.num,
                    title: `Episode ${ep.num}`,
                    videoUrl: ep.play_url, // Direct video URL
                }));

                return {
                    ...dramaDetails,
                    episodes: episodes,
                    totalEpisodes: episodes.length,
                };

            default:
                console.warn(`Unknown context for FlickReels parser: ${context}`);
                return data;
        }
    } catch (error) {
        console.error('Error parsing FlickReels data:', error, 'Data:', data);
        return null;
    }
};
