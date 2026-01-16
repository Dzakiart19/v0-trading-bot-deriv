// Ensure the global parsers object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.parsers = window.DramainAja.parsers || {};

/**
 * Normalizes a single drama item from the RadReel API.
 * @param {object} item - The raw drama item from the API.
 * @returns {object} A standardized drama object.
 */
function _normalizeRadReelDrama(item) {
    return {
        id: `radreel-${item.id}`,
        platform: 'radreel',
        title: item.title,
        cover: item.cover,
        description: item.desc || '',
    };
}

/**
 * Parses API responses from the RadReel platform.
 * @param {any} data - The raw data from the API.
 * @param {string} context - The context of the API call (e.g., 'home', 'detail', 'play').
 * @returns {any} The normalized data.
 */
window.DramainAja.parsers.parseRadReel = function(data, context) {
    try {
        switch (context) {
            case 'home':
                // Assuming data is an array of drama items
                if (!Array.isArray(data)) {
                    console.error('RadReel home data is not an array:', data);
                    return [];
                }
                return data.map(_normalizeRadReelDrama);

            case 'detail':
                // Assuming data is a single drama object with an 'episodes' array
                return {
                    ..._normalizeRadReelDrama(data),
                    episodes: data.episodes.map(ep => ({
                        episode: ep.sequence,
                        title: ep.title,
                    })),
                    totalEpisodes: data.episodes.length,
                };

            case 'episodes':
                // Assuming data is an array of episode items
                if (!Array.isArray(data)) {
                    console.error('RadReel episodes data is not an array:', data);
                    return [];
                }
                 return data.map(ep => ({
                    episode: ep.sequence,
                    title: ep.title,
                }));

            case 'play':
                // Data from /play/{id}?seq={ep}
                return {
                    videoUrl: data.videoUrl,
                    episode: data.sequence,
                    title: data.title,
                };

            default:
                console.warn(`Unknown context for RadReel parser: ${context}`);
                return data;
        }
    } catch (error) {
        console.error('Error parsing RadReel data:', error, 'Data:', data);
        return null; // Return null or an empty structure on error
    }
};
