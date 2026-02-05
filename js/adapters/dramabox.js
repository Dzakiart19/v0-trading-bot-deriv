export default function parseDramaBox(data, endpoint) {
    if (endpoint === 'foryou') {
        return (data.data?.list || []).map(item => ({
            id: item.id,
            platform: 'dramabox',
            title: item.title,
            cover: item.poster
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'dramabox',
            title: item.title,
            cover: item.poster,
            description: item.intro,
            episodes: Array.from({ length: item.ep_count || 0 }, (_, i) => ({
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
