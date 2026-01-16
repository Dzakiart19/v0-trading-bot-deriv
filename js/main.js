document.addEventListener('DOMContentLoaded', () => {
    // Render and initialize the header
    const headerContainer = document.getElementById('main-header-container');
    headerContainer.innerHTML = DramainAja.components.header.render();
    DramainAja.components.header.init();

    // Initialize the router to load the initial page
    new Router(ROUTES);
});
