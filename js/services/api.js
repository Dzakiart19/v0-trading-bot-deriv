
import stateManager from '../state.js';
import { API_CONFIG } from '../config.js';

class ApiService {
    constructor(apiConfig) {
        this.config = apiConfig;
    }

    async get(platform, endpointKey, params = {}) {
        const platformConfig = this.config[platform];
        if (!platformConfig) {
            throw new Error(`Platform '${platform}' not found in API_CONFIG`);
        }

        let endpoint = platformConfig.endpoints[endpointKey];
        if (!endpoint) {
            throw new Error(`Endpoint key '${endpointKey}' not found for platform '${platform}'`);
        }

        // Replace path variables like {id}
        for (const key in params) {
            if (endpoint.includes(`{${key}}`)) {
                endpoint = endpoint.replace(`{${key}}`, params[key]);
                delete params[key]; // remove it from query params
            }
        }

        // Remove the "GET " prefix from the endpoint string
        endpoint = endpoint.replace(/^GET\s+/, '');

        const queryString = new URLSearchParams(params).toString();
        const url = `${platformConfig.baseUrl}${endpoint}${queryString ? '?' + queryString : ''}`;

        const timeout = stateManager.get('config.timeout');
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        try {
            const response = await fetch(url, { signal: controller.signal });
            clearTimeout(timeoutId);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                console.error(`Request timed out for URL: ${url}`);
            } else {
                console.error(`Fetch error for URL: ${url}`, error);
            }
            throw error;
        }
    }
}

// Note: API_CONFIG is not yet defined in config.js, so this will be initialized with an empty object.
// We will populate API_CONFIG in a later step.
const apiService = new ApiService(API_CONFIG || {});
export default apiService;
