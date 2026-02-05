export default function parseStarShort(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data?.list || []).map(item => ({
            id: item.id,
            platform: 'starshort',
            title: item.title,
            cover: item.cover
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'starshort',
            title: item.title,
            cover: item.cover,
            description: item.intro,
            episodes: Array.from({ length: item.episode_count || 0 }, (_, i) => ({
                id: i + 1,
                title: `Episode ${i + 1}`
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
