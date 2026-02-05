import { apiService } from '../services/api.js';
import { DramaCard } from '../components/dramaCard.js';
import { Loading } from '../components/loading.js';
import { stateManager } from '../state.js';
import { API_CONFIG } from '../config.js';

export default class HomePage {
    constructor() {
        this.data = [];
    }

    async render() {
        const currentPlatform = stateManager.get('ui.currentPlatform') || 'all';

        return `
            <div class="home-page">
                <section class="hero-section">
                    <div class="hero-content">
                        <h1>Streaming Drama Favoritmu</h1>
                        <p>Akses ribuan drama dari berbagai platform dalam satu genggaman.</p>
                    </div>
                </section>

                <div class="content-container">
                    ${currentPlatform === 'all' ? this.renderMultiPlatform() : this.renderSinglePlatform(currentPlatform)}
                </div>
            </div>
        `;
    }

    renderMultiPlatform() {
        const platforms = Object.keys(API_CONFIG.platforms).slice(0, 5); // Just show first 5 for home
        return platforms.map(p => `
            <section class="drama-row">
                <div class="row-header">
                    <h2>${API_CONFIG.platforms[p].name}</h2>
                    <a href="#/platforms" class="view-all">Lihat Semua <i class="fas fa-chevron-right"></i></a>
                </div>
                <div class="drama-grid" id="grid-${p}">
                    ${Loading()}
                </div>
            </section>
        `).join('');
    }

    renderSinglePlatform(platform) {
        return `
            <section class="drama-row">
                <div class="row-header">
                    <h2>${API_CONFIG.platforms[platform].name}</h2>
                </div>
                <div class="drama-grid" id="grid-${platform}">
                    ${Loading()}
                </div>
            </section>
        `;
    }

    async afterRender() {
        const currentPlatform = stateManager.get('ui.currentPlatform') || 'all';

        if (currentPlatform === 'all') {
            const platforms = Object.keys(API_CONFIG.platforms).slice(0, 5);
            platforms.forEach(async (p) => {
                const dramas = await apiService.fetch(p, 'home');
                const grid = document.getElementById(`grid-${p}`);
                if (grid) {
                    grid.innerHTML = dramas.map(d => DramaCard(d)).join('');
                }
            });
        } else {
            const dramas = await apiService.fetch(currentPlatform, 'home');
            const grid = document.getElementById(`grid-${currentPlatform}`);
            if (grid) {
                grid.innerHTML = dramas.map(d => DramaCard(d)).join('');
            }
        }
    }
}
