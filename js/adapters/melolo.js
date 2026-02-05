export default function parseMelolo(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data?.list || []).map(item => ({
            id: item.id,
            platform: 'melolo',
            title: item.title,
            cover: item.poster
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'melolo',
            title: item.title,
            cover: item.poster,
            description: item.intro,
            episodes: (item.episodes || []).map(ep => ({
                id: ep.number,
                title: `Episode ${ep.number}`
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
