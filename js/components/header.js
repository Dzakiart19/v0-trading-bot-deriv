import { ROUTES } from '../config.js';
import { PlatformSwitcher } from './platformSwitcher.js';

export class Header {
    constructor() {
        this.platformSwitcher = new PlatformSwitcher();
    }

    async render() {
        return `
            <nav class="navbar">
                <div class="nav-container">
                    <div class="nav-left">
                        <a href="${ROUTES.home}" class="logo">
                            <i class="fas fa-play-circle"></i>
                            <span>Dramain Aja</span>
                        </a>
                    </div>

                    <div class="nav-center">
                        <ul class="nav-links">
                            <li><a href="${ROUTES.home}"><i class="fas fa-home"></i> Home</a></li>
                            <li><a href="${ROUTES.trending}"><i class="fas fa-fire"></i> Trending</a></li>
                            <li><a href="${ROUTES.new}"><i class="fas fa-calendar-plus"></i> New</a></li>
                            <li><a href="${ROUTES.ranking}"><i class="fas fa-trophy"></i> Rank</a></li>
                            <li><a href="${ROUTES.platforms}"><i class="fas fa-server"></i> Platforms</a></li>
                        </ul>
                    </div>

                    <div class="nav-right">
                        <div class="search-bar">
                            <input type="text" id="search-input" placeholder="Cari drama...">
                            <button id="search-btn"><i class="fas fa-search"></i></button>
                        </div>
                        <div id="platform-switcher-container"></div>
                    </div>
                </div>
            </nav>
        `;
    }

    afterRender() {
        // Render Platform Switcher
        const container = document.getElementById('platform-switcher-container');
        if (container) {
            container.innerHTML = this.platformSwitcher.render();
            this.platformSwitcher.afterRender();
        }

        // Search logic
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        const handleSearch = () => {
            const query = searchInput.value.trim();
            if (query.length >= 3) {
                window.location.hash = `#/search?q=${encodeURIComponent(query)}`;
            }
        };

        searchBtn.addEventListener('click', handleSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }
}
