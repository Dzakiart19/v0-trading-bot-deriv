export const generateMockDrama = (platform, id) => ({
    id: id || Math.random().toString(36).substr(2, 9),
    platform: platform || 'radreel',
    title: `Drama Mock ${platform} ${id || ''}`,
    cover: `https://picsum.photos/seed/${platform}${id}/300/450`,
    description: 'Ini adalah deskripsi drama mock untuk tujuan pengembangan.',
    tags: ['Romance', 'Action', 'Drama'],
    status: 'Ongoing',
    rating: (Math.random() * 5 + 5).toFixed(1),
    episodes: Array.from({ length: 10 }, (_, i) => ({
        id: i + 1,
        title: `Episode ${i + 1}`,
        thumbnail: `https://picsum.photos/seed/${platform}${id}${i}/320/180`,
        duration: '02:30'
    }))
});

export const generateMockList = (platform, count = 10) => {
    return Array.from({ length: count }, (_, i) => generateMockDrama(platform, `${platform}-${i}`));
};

export const generateMockVideoUrl = () => {
    return 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8'; // Sample HLS stream
};

export const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func.apply(this, args), wait);
    };
};

export const parseUrlParams = () => {
    const hash = window.location.hash;
    const parts = hash.split('/');
    // Simple parser for common patterns
    // #/drama/platform-id -> { page: 'drama', id: 'platform-id' }
    // #/play/platform-id/episode/1 -> { page: 'play', id: 'platform-id', ep: '1' }
    if (parts[1] === 'drama') return { page: 'drama', id: parts[2] };
    if (parts[1] === 'play') return { page: 'play', id: parts[2], ep: parts[4] };
    if (parts[1] === 'search') {
        const query = new URLSearchParams(window.location.search).get('q');
        return { page: 'search', q: query };
    }
    return { page: parts[1] || 'home' };
};

export const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    return [h, m, s].map(v => v.toString().padStart(2, '0')).filter((v, i) => v !== '00' || i > 0).join(':');
};
