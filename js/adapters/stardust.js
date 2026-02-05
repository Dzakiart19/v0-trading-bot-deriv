export default function parseStardustTV(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data || []).map(item => ({
            id: item.id,
            platform: 'stardust',
            title: item.title,
            cover: item.cover
        }));
    }
    if (endpoint === 'detail') {
        return {
            id: data.id,
            platform: 'stardust',
            title: data.title,
            cover: data.cover,
            description: data.intro,
            episodes: (data.episodes || []).map(ep => ({
                id: ep.number,
                title: ep.title || `Episode ${ep.number}`,
                videoUrl: ep.videoUrl
            }))
        };
    }
    return data;
}
