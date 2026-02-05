import { API_CONFIG } from '../config.js';
import { stateManager } from '../state.js';

export class PlatformSwitcher {
    constructor() {
        this.platforms = [
            { id: 'all', name: 'Semua Platform', icon: 'fas fa-layer-group', color: '#58a6ff' },
            ...Object.entries(API_CONFIG.platforms).map(([id, config]) => ({
                id,
                name: config.name,
                icon: 'fas fa-play-circle',
                color: '#e50914'
            }))
        ];
    }

    render() {
        const currentId = stateManager.get('ui.currentPlatform') || 'all';
        const current = this.platforms.find(p => p.id === currentId) || this.platforms[0];

        return `
            <div class="platform-switcher" id="platformSwitcher">
                <button class="switcher-toggle" aria-haspopup="true" aria-expanded="false">
                    <i class="${current.icon}"></i>
                    <span class="platform-name">${current.name}</span>
                    <i class="fas fa-chevron-down"></i>
                </button>
                <div class="switcher-dropdown" role="menu" hidden>
                    <div class="dropdown-header">
                        <i class="fas fa-layer-group"></i>
                        <span>Pilih Platform</span>
                    </div>
                    <div class="dropdown-list" role="group">
                        ${this.platforms.map(p => `
                            <button class="dropdown-item ${p.id === currentId ? 'active' : ''}" data-id="${p.id}">
                                <i class="${p.icon}" style="color: ${p.color}"></i>
                                <span>${p.name}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    afterRender() {
        const switcher = document.getElementById('platformSwitcher');
        if (!switcher) return;

        const toggle = switcher.querySelector('.switcher-toggle');
        const dropdown = switcher.querySelector('.switcher-dropdown');
        const items = switcher.querySelectorAll('.dropdown-item');

        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const expanded = toggle.getAttribute('aria-expanded') === 'true';
            toggle.setAttribute('aria-expanded', !expanded);
            dropdown.hidden = expanded;
        });

        items.forEach(item => {
            item.addEventListener('click', () => {
                const id = item.dataset.id;
                stateManager.set('ui.currentPlatform', id);

                // Close dropdown
                toggle.setAttribute('aria-expanded', 'false');
                dropdown.hidden = true;

                // Reload current page by re-triggering hash change if necessary,
                // or just call a reload function. Here we just re-render current hash.
                window.dispatchEvent(new HashChangeEvent('hashchange'));
            });
        });

        // Click outside to close
        document.addEventListener('click', (e) => {
            if (!switcher.contains(e.target)) {
                toggle.setAttribute('aria-expanded', 'false');
                dropdown.hidden = true;
            }
        });
    }
}
