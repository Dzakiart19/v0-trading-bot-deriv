// Ensure the global parsers object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.parsers = window.DramainAja.parsers || {};

/**
 * Normalizes a single drama item from the DotDrama API.
 * @param {object} item - The raw drama item from the API's 'lint' array.
 * @returns {object} A standardized drama object.
 */
function _normalizeDotDrama(item) {
    return {
        id: `dotdrama-${item.dguid}`,
        platform: 'dotdrama',
        title: item.dname,
        cover: item.dcup,
        description: item.dwill,
    };
}

/**
 * Parses API responses from the DotDrama platform.
 * @param {any} data - The raw data from the API.
 * @param {string} context - The context of the API call (e.g., 'home', 'detail').
 * @returns {any} The normalized data.
 */
window.DramainAja.parsers.parseDotDrama = function(data, context) {
    try {
        switch (context) {
            case 'home':
                // The actual drama list is nested inside data.dgiv.lint
                if (!data || !data.dgiv || !Array.isArray(data.dgiv.lint)) {
                    console.error('DotDrama home data is not in the expected format:', data);
                    return [];
                }
                return data.dgiv.lint.map(_normalizeDotDrama);

            case 'detail':
                 // The detail response has a similar structure
                const dramaDetails = _normalizeDotDrama(data);

                // Episodes are in the 'funi' array with multi-quality video links
                const episodes = data.funi.map((ep, index) => ({
                    episode: index + 1,
                    title: `Episode ${index + 1}`,
                    // Extract the highest quality video URL available
                    videoUrl: ep.find(q => q.Dbag === '720P')?.Mopp || ep[0]?.Mopp,
                    qualities: ep.map(q => ({
                        quality: q.Dbag,
                        url: q.Mopp,
                    })),
                }));

                return {
                    ...dramaDetails,
                    episodes: episodes,
                    totalEpisodes: episodes.length,
                };

            default:
                console.warn(`Unknown context for DotDrama parser: ${context}`);
                return data;
        }
    } catch (error) {
        console.error('Error parsing DotDrama data:', error, 'Data:', data);
        return null;
    }
};
