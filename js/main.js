
import Router from './router.js';
import Header from './components/header.js';

document.addEventListener('DOMContentLoaded', () => {
    const appContainer = document.getElementById('app-container');
    const headerContainer = document.getElementById('main-header');

    const header = new Header(headerContainer);
    header.render();

    new Router(appContainer);
});
