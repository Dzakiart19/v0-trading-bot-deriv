class Router {
    constructor(routes) {
        this.routes = routes;
        this.init();
    }

    init() {
        window.addEventListener('hashchange', () => this.handleRouteChange());
        this.handleRouteChange();
    }

    handleRouteChange() {
        const hash = window.location.hash.slice(2); // Remove #/
        const parts = hash.split('/');
        const pageKey = parts[0];
        const page = this.routes[pageKey] || 'home';

        let params = [];
        if (page === 'detail' && parts.length === 2) { // e.g., #/drama/radreel-VYmk
            params = parts[1].split('-');
        } else if (page === 'player' && parts.length === 4) { // e.g., #/play/radreel-VYmk/episode/1
            params = [parts[1], parts[3]];
        } else {
            params = parts.slice(1);
        }

        DramainAja.state.set('ui.currentPage', page);
        this.loadPage(page, params);
    }

    async loadPage(page, params) {
        const pageFunctionName = `render${page.charAt(0).toUpperCase() + page.slice(1)}Page`;
        const pageRenderer = window.DramainAja.pages[page.toLowerCase()];

        if (typeof pageRenderer === 'function') {
            try {
                // Clear the app container before rendering the new page
                document.getElementById('app').innerHTML = '';
                await pageRenderer(params);
            } catch (error) {
                console.error(`Error rendering page ${page}:`, error);
                document.getElementById('app').innerHTML = '<h1>Error loading page.</h1>';
            }
        } else {
            console.error(`Page renderer for "${page}" not found.`);
            document.getElementById('app').innerHTML = '<h1>404 - Page Not Found</h1>';
        }
    }
}
