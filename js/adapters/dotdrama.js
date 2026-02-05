export default function parseDotDrama(data, endpoint) {
    if (endpoint === 'list') {
        const list = data.dgiv?.lint || [];
        return list.map(item => ({
            id: item.dcup,
            platform: 'dotdrama',
            title: item.nseri,
            cover: item.pday
        }));
    }
    if (endpoint === 'detail') {
        const item = data.dgiv?.lint?.[0] || {};
        return {
            id: item.dcup,
            platform: 'dotdrama',
            title: item.nseri,
            cover: item.pday,
            description: item.dwill,
            episodes: (item.funi || []).map((ep, index) => ({
                id: index + 1,
                title: `Episode ${index + 1}`,
                videoUrl: ep.Mopp,
                quality: ep.Dbag
            }))
        };
    }
    return data;
}
