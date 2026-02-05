export default function parseMicro(data, endpoint) {
    if (endpoint === 'list') {
        return (data.data?.list || []).map(item => ({
            id: item.id,
            platform: 'micro',
            title: item.title,
            cover: item.cover
        }));
    }
    if (endpoint === 'detail') {
        const item = data.data || {};
        return {
            id: item.id,
            platform: 'micro',
            title: item.title,
            cover: item.cover,
            description: item.intro,
            videoUrl: item.Bpromp, // Video URL is in detail for Micro
            episodes: Array.from({ length: item.episode_count || 0 }, (_, i) => ({
                id: i + 1,
                title: `Episode ${i + 1}`
            }))
        };
    }
    return data;
}
