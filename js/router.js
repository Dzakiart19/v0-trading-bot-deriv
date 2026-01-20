
import { ROUTES } from './config.js';

class Router {
    constructor(container) {
        this.container = container;
        this.routes = ROUTES;
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRouteChange());
        this.handleRouteChange();
    }

    handleRouteChange() {
        const hash = window.location.hash || '#/home';
        const route = this.findRoute(hash);
        this.render(route);
    }

    findRoute(hash) {
        const path = hash.split('?')[0];
        for (const route of this.routes) {
            const regex = new RegExp(`^${route.path.replace(/:\w+/g, '([\\w-]+)')}$`);
            const match = path.match(regex);

            if (match) {
                const params = {};
                const keys = route.path.match(/:(\w+)/g) || [];
                keys.forEach((key, index) => {
                    params[key.substring(1)] = match[index + 1];
                });
                return { ...route, params };
            }
        }
        return this.routes.find(r => r.path === '#/home'); // Fallback to home
    }

    async render(route) {
        if (route && route.page) {
            const pageModule = await route.page();
            const pageInstance = new pageModule.default(this.container, route.params);
            pageInstance.render();
        } else {
            this.container.innerHTML = '<h1>404 - Page Not Found</h1>';
        }
    }
}

export default Router;
