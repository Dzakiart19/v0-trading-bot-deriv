import { ROUTES } from './config.js';
import { stateManager } from './state.js';

export class Router {
    constructor(routes) {
        this.routes = routes;
        this.currentRoute = null;
        window.addEventListener('hashchange', () => this.handleRouteChange());
    }

    init() {
        this.handleRouteChange();
    }

    handleRouteChange() {
        const hash = window.location.hash || '#/home';
        const matched = this.matchRoute(hash);

        if (matched) {
            this.currentRoute = matched;
            stateManager.set('ui.currentPage', matched.name);
            this.renderPage(matched);
        } else {
            console.error('No route matched for', hash);
            // Default to home or 404
            window.location.hash = '#/home';
        }
    }

    matchRoute(hash) {
        for (const [name, pattern] of Object.entries(this.routes)) {
            const regex = this.patternToRegex(pattern);
            const match = hash.match(regex);
            if (match) {
                const params = this.extractParams(pattern, match);
                return { name, params, pattern };
            }
        }
        return null;
    }

    patternToRegex(pattern) {
        return new RegExp('^' + pattern.replace(/:[^\s/]+/g, '([\\w-]+)') + '$');
    }

    extractParams(pattern, match) {
        const paramNames = (pattern.match(/:[^\s/]+/g) || []).map(p => p.slice(1));
        const params = {};
        paramNames.forEach((name, i) => {
            params[name] = match[i + 1];
        });
        return params;
    }

    async renderPage(route) {
        const mainContent = document.getElementById('main-content');
        mainContent.innerHTML = '<div class="loading">Loading...</div>';

        try {
            const pageModule = await import(`./pages/${route.name}.js`);
            if (pageModule.default) {
                const page = new pageModule.default(route.params);
                const html = await page.render();
                mainContent.innerHTML = html;
                if (page.afterRender) {
                    page.afterRender();
                }
            }
        } catch (error) {
            console.error('Failed to render page:', error);
            mainContent.innerHTML = `<div class="error">Gagal memuat halaman: ${error.message}</div>`;
        }
    }
}
