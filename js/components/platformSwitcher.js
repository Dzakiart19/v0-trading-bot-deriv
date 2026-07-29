// Ensure the global components object exists
window.DramainAja = window.DramainAja || {};
window.DramainAja.components = window.DramainAja.components || {};

function renderPlatformSwitcher() {
    const platforms = Object.values(API_CONFIG);
    const allPlatformsCount = 0; // This will be dynamic later

    const platformItems = platforms.map(p => `
        <a href="#" class="dropdown-item" role="menuitem" data-platform="${p.id}">
            <i class="${p.icon || 'fas fa-play-circle'}" style="color: ${p.color || '#000'};"></i>
            <span>${p.name}</span>
        </a>
    `).join('');

    return `
        <div class="platform-switcher" id="platformSwitcher">
            <button class="switcher-toggle" aria-haspopup="true" aria-expanded="false">
                <i class="fas fa-server"></i>
                <span class="platform-name">Semua Platform</span>
                <i class="fas fa-chevron-down"></i>
            </button>
            <div class="switcher-dropdown" role="menu" hidden>
                <div class="dropdown-header">
                    <i class="fas fa-layer-group"></i>
                    <span>Pilih Platform</span>
                </div>
                <div class="dropdown-list" role="group">
                    <a href="#" class="dropdown-item active" role="menuitem" data-platform="all">
                        <i class="fas fa-globe"></i>
                        <span>Semua Platform</span>
                    </a>
                    ${platformItems}
                </div>
            </div>
        </div>
    `;
}

function initPlatformSwitcher() {
    const switcher = document.getElementById('platformSwitcher');
    if (!switcher) return;

    const toggle = switcher.querySelector('.switcher-toggle');
    const dropdown = switcher.querySelector('.switcher-dropdown');
    const platformName = switcher.querySelector('.platform-name');

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', !isExpanded);
        dropdown.hidden = isExpanded;
    });

    document.addEventListener('click', (e) => {
        if (!switcher.contains(e.target)) {
            toggle.setAttribute('aria-expanded', 'false');
            dropdown.hidden = true;
        }
    });

    dropdown.addEventListener('click', (e) => {
        const item = e.target.closest('.dropdown-item');
        if (item) {
            e.preventDefault();
            const platformId = item.dataset.platform;

            DramainAja.state.set('ui.currentPlatform', platformId);
            platformName.textContent = item.querySelector('span').textContent;

            toggle.setAttribute('aria-expanded', 'false');
            dropdown.hidden = true;

            // Reload the current page to apply the filter
            const currentHash = window.location.hash || '#/home';
            window.location.hash = '#';
            window.location.hash = currentHash;
        }
    });
}

window.DramainAja.components.platformSwitcher = {
    render: renderPlatformSwitcher,
    init: initPlatformSwitcher
};
