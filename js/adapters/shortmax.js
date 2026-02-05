export default function parseShortMax(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data || []).map(item => ({
            id: item.id,
            platform: 'shortmax',
            title: item.title,
            cover: item.poster
        }));
    }
    if (endpoint === 'detail') {
        return {
            id: data.id,
            platform: 'shortmax',
            title: data.title,
            cover: data.poster,
            description: data.intro,
            episodes: (data.episodes || []).map(ep => ({
                id: ep.number,
                title: `Episode ${ep.number}`
            }))
        };
    }
    if (endpoint === 'play') {
        return {
            videoUrl: data.url
        };
    }
    return data;
}
