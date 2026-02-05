export default function parseFlick(data, endpoint) {
    if (endpoint === 'home') {
        return (data.data || []).map(item => ({
            id: item.playlet_id,
            platform: 'flick',
            title: item.title,
            cover: item.cover
        }));
    }
    if (endpoint === 'detail') {
        return {
            id: data.playlet_id,
            platform: 'flick',
            title: data.title,
            cover: data.cover,
            description: data.intro,
            episodes: (data.list || []).map((ep, index) => ({
                id: index + 1,
                title: ep.title || `Episode ${index + 1}`,
                videoUrl: ep.play_url
            }))
        };
    }
    return data;
}
