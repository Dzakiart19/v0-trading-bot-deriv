export const storage = {
    get: (key) => {
        const value = localStorage.getItem(`dramainaja_${key}`);
        try {
            return value ? JSON.parse(value) : null;
        } catch (e) {
            return value;
        }
    },
    set: (key, value) => {
        localStorage.setItem(`dramainaja_${key}`, JSON.stringify(value));
    },
    remove: (key) => {
        localStorage.removeItem(`dramainaja_${key}`);
    },
    clear: () => {
        Object.keys(localStorage).forEach(key => {
            if (key.startsWith('dramainaja_')) {
                localStorage.removeItem(key);
            }
        });
    }
};
