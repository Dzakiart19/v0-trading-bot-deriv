export default function parseDramaDash(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data || []).map(item => ({
            id: item.id,
            platform: 'dramadash',
            title: item.name,
            cover: item.poster
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'dramadash',
            title: item.name,
            cover: item.poster,
            description: item.description,
            episodes: (item.episodes || []).map(ep => ({
                id: ep.num,
                title: `Episode ${ep.num}`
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
