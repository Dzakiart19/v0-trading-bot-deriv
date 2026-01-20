
export const API_CONFIG = {
    radreel: {
        baseUrl: 'https://dramabos.asia/api/radreel/api/v1',
        endpoints: {
            home: 'GET /home',
            detail: 'GET /drama/{id}',
            episodes: 'GET /episodes/{id}',
            play: 'GET /play/{id}' // ?seq={episode} is a query param
        }
    },
    flick: {
        baseUrl: 'https://dramabos.asia/api/flick',
        endpoints: {
            home: 'GET /home', // ?page=1&page_size=20&lang=6
            detail: 'GET /drama/{id}' // ?lang=3
        }
    },
    dotdrama: {
        baseUrl: 'https://dramabos.asia/api/dotdrama/api',
        endpoints: {
            home: 'GET /drama/list', // ?page=1&limit=10&lang=id
            detail: 'GET /drama/{id}'
        }
    },
    netshort: {
        baseUrl: 'https://dramabos.asia/api/netshort/api',
        endpoints: {
            search: 'GET /drama/find', // ?q=love&page=1&size=10
            detail: 'GET /drama/info/{id}',
            play: 'GET /drama/view/{id}/ep/{episode}'
        }
    },
    shortmax: {
        baseUrl: 'https://dramabos.asia/api/shortmax',
        endpoints: {
            home: 'GET /api/v1/home',
            detail: 'GET /api/v1/episodes/{id}',
            play: 'GET /api/v1/play/{id}' // ?ep={episode}
        }
    },
    starshort: {
        baseUrl: 'https://dramabos.asia/api/starshort',
        endpoints: {
            home: 'GET /api/v1/home', // ?page=1&size=20
            detail: 'GET /api/v1/drama/{id}',
            play: 'GET /api/v1/play/{id}' // ?ep={episode}
        }
    },
    stardusttv: {
        baseUrl: 'https://dramabos.asia/api/stardusttv',
        endpoints: {
            home: 'GET /home',
            detail: 'GET /episodes/{id}'
        }
    },
    dramadash: {
        baseUrl: 'https://dramabos.asia/api/dramadash',
        endpoints: {
            home: 'GET /api/home',
            detail: 'GET /api/drama/{id}',
            play: 'GET /api/episode/{dramaId}/{episode}'
        }
    },
    dramawave: {
        baseUrl: 'https://dramabos.asia/api/dramawave/api/v1',
        endpoints: {
            home: 'GET /feed/popular', // ?page=1&limit=20
            detail: 'GET /dramas/{id}',
            play: 'GET /dramas/{id}/play/{episode}'
        }
    },
    dramabox: {
        baseUrl: 'https://dramabos.asia/api/dramabox',
        endpoints: {
            home: 'GET /foryou/1',
            detail: 'GET /drama/{id}',
            play: 'GET /watch/player' // ?dramaId={id}&ep={episode}
        }
    },
    viglo: {
        baseUrl: 'https://dramabos.asia/api/viglo',
        endpoints: {
            home: 'GET /api/v1/home', // ?page=1&size=20
            detail: 'GET /api/v1/program/{id}',
            play: 'GET /api/v1/pool/play' // ?programId={id}&ep={episode}
        }
    },
    micro: {
        baseUrl: 'https://dramabos.asia/api/micro',
        endpoints: {
            home: 'GET /api/v1/list', // ?page=1&size=20
            detail: 'GET /api/v1/drama/{id}'
        }
    },
    melolo: {
        baseUrl: 'https://dramabos.asia/api/melolo',
        endpoints: {
            home: 'GET /api/v1/home', // ?offset=0&count=20
            detail: 'GET /api/v1/detail/{id}',
            play: 'GET /api/v1/video/{id}'
        }
    },
    meloshort: {
        baseUrl: 'https://dramabos.asia/api/meloshort',
        endpoints: {
            home: 'GET /api/home', // ?page=1&page_size=20
            detail: 'GET /api/drama/{id}',
            play: 'GET /api/play/{id}/{episode}'
        }
    },
    reelife: {
        baseUrl: 'https://dramabos.asia/api/reelife/v1',
        endpoints: {
            home: 'GET /v1/home', // ?page=1&size=20
            detail: 'GET /v1/book/{id}',
            play: 'GET /v1/play/{id}/{episode}'
        }
    }
};

export const ROUTES = [
    { path: '#/home', page: () => import('./pages/home.js') },
    { path: '#/trending', page: () => import('./pages/trending.js') },
    { path: '#/new', page: () => import('./pages/new.js') },
    { path: '#/ranking', page: () => import('./pages/ranking.js') },
    { path: '#/platforms', page: () => import('./pages/platforms.js') },
    { path: '#/search', page: () => import('./pages/search.js') },
    { path: '#/drama/:platform-:id', page: () => import('./pages/detail.js') },
    { path: '#/play/:platform-:id/episode/:ep', page: () => import('./pages/player.js') }
];
