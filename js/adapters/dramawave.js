export default function parseDramaWave(data, endpoint) {
    if (endpoint === 'feed') {
        return (data.data || []).map(item => ({
            id: item.id,
            platform: 'dramawave',
            title: item.title,
            cover: item.poster
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'dramawave',
            title: item.title,
            cover: item.poster,
            description: item.summary,
            episodes: (item.episodes || []).map(ep => ({
                id: ep.sequence,
                title: `Episode ${ep.sequence}`
            }))
        };
    }
    if (endpoint === 'play') {
        return {
            videoUrl: data.data?.url
        };
    }
    return data;
}
