export const API_CONFIG = {
    proxy: 'https://dramabos.asia/api',
    platforms: {
        radreel: {
            name: 'RadReel',
            base: 'https://dramabos.asia/api/radreel/api/v1',
            endpoints: {
                home: '/home',
                detail: '/drama/:id',
                episodes: '/episodes/:id',
                play: '/play/:id?seq=:ep'
            }
        },
        flick: {
            name: 'FlickReels',
            base: 'https://dramabos.asia/api/flick',
            endpoints: {
                home: '/home?page=1&page_size=20&lang=6',
                detail: '/drama/:id?lang=3'
            }
        },
        dotdrama: {
            name: 'DotDrama',
            base: 'https://dramabos.asia/api/dotdrama/api',
            endpoints: {
                list: '/drama/list?page=1&limit=10&lang=id',
                detail: '/drama/:id'
            }
        },
        netshort: {
            name: 'NetShort',
            base: 'https://dramabos.asia/api/netshort/api',
            endpoints: {
                find: '/drama/find?q=:q&page=1&size=10',
                detail: '/drama/info/:id',
                play: '/drama/view/:id/ep/:ep'
            }
        },
        shortmax: {
            name: 'ShortMax',
            base: 'https://dramabos.asia/api/shortmax/api/v1',
            endpoints: {
                home: '/home',
                detail: '/episodes/:id',
                play: '/play/:id?ep=:ep'
            }
        },
        starshort: {
            name: 'StarShort',
            base: 'https://dramabos.asia/api/starshort/api/v1',
            endpoints: {
                home: '/home?page=1&size=20',
                detail: '/drama/:id',
                play: '/play/:id?ep=:ep'
            }
        },
        stardust: {
            name: 'StardustTV',
            base: 'https://dramabos.asia/api/stardusttv',
            endpoints: {
                home: '/home',
                detail: '/episodes/:id'
            }
        },
        dramadash: {
            name: 'DramaDash',
            base: 'https://dramabos.asia/api/dramadash/api',
            endpoints: {
                home: '/home',
                detail: '/drama/:id',
                play: '/episode/:id/:ep'
            }
        },
        dramawave: {
            name: 'DramaWave',
            base: 'https://dramabos.asia/api/dramawave/api/v1',
            endpoints: {
                feed: '/feed/popular?page=1&limit=20',
                detail: '/dramas/:id',
                play: '/dramas/:id/play/:ep'
            }
        },
        dramabox: {
            name: 'DramaBox',
            base: 'https://dramabos.asia/api/dramabox',
            endpoints: {
                foryou: '/foryou/1',
                detail: '/drama/:id',
                play: '/watch/player?dramaId/:id&ep=:ep'
            }
        },
        viglo: {
            name: 'Viglo',
            base: 'https://dramabos.asia/api/viglo/api/v1',
            endpoints: {
                home: '/home?page=1&size=20',
                detail: '/program/:id',
                play: '/pool/play?programId=:id&ep=:ep'
            }
        },
        micro: {
            name: 'Micro',
            base: 'https://dramabos.asia/api/micro/api/v1',
            endpoints: {
                list: '/list?page=1&size=20',
                detail: '/drama/:id'
            }
        },
        melolo: {
            name: 'Melolo',
            base: 'https://dramabos.asia/api/melolo/api/v1',
            endpoints: {
                home: '/home?offset=0&count=20',
                detail: '/detail/:id',
                play: '/video/:id'
            }
        },
        meloshort: {
            name: 'MeloShort',
            base: 'https://dramabos.asia/api/meloshort/api',
            endpoints: {
                home: '/home?page=1&page_size=20',
                detail: '/drama/:id',
                play: '/play/:id/:ep'
            }
        },
        reelife: {
            name: 'Reelife',
            base: 'https://dramabos.asia/api/reelife/v1',
            endpoints: {
                home: '/v1/home?page=1&size=20',
                detail: '/v1/book/:id',
                play: '/v1/play/:id/:ep'
            }
        }
    }
};

export const ROUTES = {
    home: '#/home',
    trending: '#/trending',
    new: '#/new',
    ranking: '#/ranking',
    platforms: '#/platforms',
    search: '#/search',
    detail: '#/drama/:id',
    player: '#/play/:id/episode/:ep'
};
