class ApiService {
    constructor(corsProxy = 'https://proxy.cors.sh/') {
        this.cache = new Map();
        this.corsProxy = corsProxy;
    }

    async get(url, forceRefresh = false) {
        const cacheDuration = DramainAja.state.get('config.cacheDuration');

        if (!forceRefresh && this.cache.has(url)) {
            const { timestamp, data } = this.cache.get(url);
            if (Date.now() - timestamp < cacheDuration) {
                return data;
            }
        }

        // Construct the URL for the proxy
        const proxiedUrl = this.corsProxy + url.replace(/^https|http:\/\//, '');

        try {
            const response = await fetch(proxiedUrl, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Origin': 'http://localhost:3000', // Add origin for the proxy
                },
                signal: AbortSignal.timeout(DramainAja.state.get('config.timeout')),
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            this.cache.set(url, { timestamp: Date.now(), data });
            return data;
        } catch (error) {
            console.error('API request failed:', error, 'URL:', url);
            throw error;
        }
    }
}

DramainAja.api = new ApiService();
