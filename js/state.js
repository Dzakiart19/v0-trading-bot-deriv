export const AppState = {
    // Data Cache
    cache: {
        home: [],
        trending: [],
        new: [],
        ranking: [],
        dramaDetails: {},
        videoUrls: {},
        history: []
    },

    // UI State
    ui: {
        currentPage: 'home',
        currentPlatform: 'all',
        loading: { active: false, message: '', progress: 0 },
        error: { message: '', type: 'error' },
        modal: null
    },

    // Config
    config: {
        maxRetries: 2,
        timeout: 15000,
        cacheDuration: 300000 // 5 menit
    }
};

class StateManager {
    constructor(initialState) {
        this.state = initialState;
        this.subscribers = new Map();
    }

    get(path) {
        return path.split('.').reduce((obj, key) => obj && obj[key], this.state);
    }

    set(path, value, persist = false) {
        const keys = path.split('.');
        const lastKey = keys.pop();
        const target = keys.reduce((obj, key) => obj[key], this.state);

        if (target) {
            target[lastKey] = value;
            this.notify(path, value);
            if (persist) this.persist(path, value);
        }
    }

    subscribe(path, callback) {
        if (!this.subscribers.has(path)) {
            this.subscribers.set(path, []);
        }
        this.subscribers.get(path).push(callback);
    }

    notify(path, value) {
        if (this.subscribers.has(path)) {
            this.subscribers.get(path).forEach(callback => callback(value));
        }
        // Notify parent paths
        const parts = path.split('.');
        while (parts.length > 1) {
            parts.pop();
            const parentPath = parts.join('.');
            if (this.subscribers.has(parentPath)) {
                this.subscribers.get(parentPath).forEach(callback => callback(this.get(parentPath)));
            }
        }
    }

    persist(key, value) {
        localStorage.setItem(`dramainaja_${key}`, JSON.stringify(value));
    }

    loadPersisted() {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('dramainaja_')) {
                const path = key.replace('dramainaja_', '');
                try {
                    const value = JSON.parse(localStorage.getItem(key));
                    this.set(path, value);
                } catch (e) {
                    console.error('Failed to load persisted state', e);
                }
            }
        });
    }
}

export const stateManager = new StateManager(AppState);
