// Ensure the global parsers object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.parsers = window.DramainAja.parsers || {};

/**
 * Normalizes a single drama item from the NetShort API.
 * @param {object} item - The raw drama item from the API.
 * @returns {object} A standardized drama object.
 */
function _normalizeNetShortDrama(item) {
    return {
        id: `netshort-${item.id}`,
        platform: 'netshort',
        title: item.title,
        cover: item.cover,
        description: item.desc,
    };
}

/**
 * Parses API responses from the NetShort platform.
 * @param {any} data - The raw data from the API.
 * @param {string} context - The context of the API call (e.g., 'search', 'detail', 'play').
 * @returns {any} The normalized data.
 */
window.DramainAja.parsers.parseNetShort = function(data, context) {
    try {
        switch (context) {
            case 'search':
                // Assuming data is an array of drama items
                if (!Array.isArray(data)) {
                    console.error('NetShort search data is not an array:', data);
                    return [];
                }
                return data.map(_normalizeNetShortDrama);

            case 'detail':
                return {
                    ..._normalizeNetShortDrama(data),
                    episodes: data.episodes.map(ep => ({
                        episode: ep.num,
                        title: `Episode ${ep.num}`,
                    })),
                    totalEpisodes: data.episodes.length,
                };

            case 'play':
                // Assuming the play endpoint returns a direct video URL or similar structure
                return {
                    videoUrl: data.video_url || data.url, // Adjust based on actual response
                    episode: data.ep,
                    title: data.title,
                };

            default:
                console.warn(`Unknown context for NetShort parser: ${context}`);
                return data;
        }
    } catch (error) {
        console.error('Error parsing NetShort data:', error, 'Data:', data);
        return null;
    }
};
