export default function parseRadReel(data, endpoint) {
    if (endpoint === 'home') {
        return (data.dramas || []).map(item => ({
            id: item.id,
            platform: 'radreel',
            title: item.title,
            cover: item.cover,
            rating: item.rating
        }));
    }
    if (endpoint === 'detail') {
        return {
            id: data.id,
            platform: 'radreel',
            title: data.title,
            cover: data.cover,
            description: data.description,
            episodes: (data.episodes || []).map(ep => ({
                id: ep.sequence,
                title: ep.title,
                duration: ep.duration
            }))
        };
    }
    if (endpoint === 'play') {
        return {
            videoUrl: data.videoUrl
        };
    }
    return data;
}
