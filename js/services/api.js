import { API_CONFIG } from '../config.js';
import { generateMockList, generateMockDrama, generateMockVideoUrl } from '../utils.js';

export class ApiService {
    constructor() {
        this.useMock = true; // Default to mock because live APIs are unreliable as per instructions
    }

    async fetch(platform, endpoint, params = {}) {
        if (this.useMock) {
            return this.getMockData(platform, endpoint, params);
        }

        const config = API_CONFIG.platforms[platform];
        if (!config) throw new Error(`Platform ${platform} not found`);

        let url = config.base + config.endpoints[endpoint];

        // Replace params in URL
        Object.entries(params).forEach(([key, value]) => {
            url = url.replace(`:${key}`, value);
        });

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();

            // Normalize data using adapter
            const adapter = await import(`../adapters/${platform}.js`);
            return adapter.default(data, endpoint);
        } catch (error) {
            console.error(`Fetch error for ${platform}/${endpoint}:`, error);
            // Fallback to mock on error
            return this.getMockData(platform, endpoint, params);
        }
    }

    getMockData(platform, endpoint, params) {
        console.log(`Using mock data for ${platform}/${endpoint}`);
        if (endpoint === 'home' || endpoint === 'list' || endpoint === 'feed' || endpoint === 'foryou') {
            return generateMockList(platform);
        }
        if (endpoint === 'detail') {
            return generateMockDrama(platform, params.id);
        }
        if (endpoint === 'play') {
            return { videoUrl: generateMockVideoUrl() };
        }
        return null;
    }
}

export const apiService = new ApiService();
