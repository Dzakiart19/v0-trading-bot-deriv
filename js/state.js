const AppState = {
  cache: {
    home: [],
    trending: [],
    new: [],
    ranking: [],
    dramaDetails: {},
    videoUrls: {},
    history: []
  },
  ui: {
    currentPage: 'home',
    currentPlatform: 'all',
    loading: { active: false, message: '', progress: 0 },
    error: { message: '', type: 'error' },
    modal: null
  },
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
    const keys = key.split('.');
    return keys.reduce((acc, k) => acc && acc[k], this.state);
  }

  set(key, value, persist = false) {
    const keys = key.split('.');
    let currentState = this.state;
    for (let i = 0; i < keys.length - 1; i++) {
      currentState = currentState[keys[i]];
    }
    currentState[keys[keys.length - 1]] = value;

    if (this.subscribers[key]) {
      this.subscribers[key].forEach(callback => callback(value));
    }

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

  persist(key) {
    try {
      localStorage.setItem(key, JSON.stringify(this.get(key)));
    } catch (error) {
      console.error('Failed to persist state:', error);
    }
  }
}

const DramainAja = {
    state: new StateManager(AppState)
};
