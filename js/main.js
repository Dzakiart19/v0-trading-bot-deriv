import { Router } from './router.js';
import { ROUTES } from './config.js';
import { stateManager } from './state.js';
import { Header } from './components/header.js';

class App {
    constructor() {
        this.router = new Router(ROUTES);
        this.header = new Header();
    }

    async init() {
        console.log('Dramain Aja Initializing...');

        // Load persisted state (history, etc)
        stateManager.loadPersisted();

        // Render Header
        const headerContainer = document.getElementById('header-container');
        headerContainer.innerHTML = await this.header.render();
        if (this.header.afterRender) {
            this.header.afterRender();
        }

        // Init Router
        this.router.init();
    }
}

const app = new App();
window.addEventListener('DOMContentLoaded', () => app.init());

export default app;
