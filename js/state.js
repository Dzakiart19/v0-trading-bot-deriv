
const AppState = {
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
    cacheDuration: 300000 // 5 minutes
  }
};

class StateManager {
    constructor(initialState) {
        this.state = initialState;
        this.subscribers = {};
    }

    get(key) {
        return key.split('.').reduce((acc, k) => acc && acc[k], this.state);
    }

    set(key, value, persist = false) {
        const keys = key.split('.');
        keys.reduce((acc, k, i) => {
            if (i === keys.length - 1) {
                acc[k] = value;
            } else if (!acc[k]) {
                acc[k] = {};
            }
            return acc[k];
        }, this.state);

        this.notify(key, value);
        if (persist) {
            this.persist(key);
        }
    }

    subscribe(key, callback) {
        if (!this.subscribers[key]) {
            this.subscribers[key] = [];
        }
        this.subscribers[key].push(callback);
    }

    notify(key, value) {
        if (this.subscribers[key]) {
            this.subscribers[key].forEach(callback => callback(value));
        }
    }

    persist(key) {
        localStorage.setItem(`dramainaja.${key}`, JSON.stringify(this.get(key)));
    }
}

const stateManager = new StateManager(AppState);
export default stateManager;
