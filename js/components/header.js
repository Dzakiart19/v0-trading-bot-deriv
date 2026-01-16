// Ensure the global components object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.components = window.DramainAja.components || {};

function renderHeader() {
    return `
        <header class="main-header">
            <div class="logo">
                <a href="#/home">Dramain Aja</a>
            </div>
            <nav class="main-nav">
                <a href="#/home">Home</a>
                <a href="#/trending">Trending</a>
                <a href="#/new">New</a>
                <a href="#/ranking">Rank</a>
                <a href="#/platforms">Platforms</a>
            </nav>
            <div class="header-actions">
                ${DramainAja.components.platformSwitcher.render()}
                <div class="search-bar">
                    <input type="search" id="searchInput" placeholder="Search for drama...">
                </div>
            </div>
        </header>
    `;
}

function initHeader() {
    DramainAja.components.platformSwitcher.init();

    const searchInput = document.getElementById('searchInput');
    let debounceTimeout;

    searchInput.addEventListener('input', () => {
        clearTimeout(debounceTimeout);
        debounceTimeout = setTimeout(() => {
            const query = searchInput.value.trim();
            if (query.length >= 3) {
                window.location.hash = `#/search?q=${encodeURIComponent(query)}`;
            }
        }, 300); // 300ms debounce
    });
}


window.DramainAja.components.header = {
    render: renderHeader,
    init: initHeader,
};
