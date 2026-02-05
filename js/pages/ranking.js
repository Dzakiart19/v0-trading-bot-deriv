import { apiService } from '../services/api.js';
import { DramaCard } from '../components/dramaCard.js';
import { Loading } from '../components/loading.js';
import { stateManager } from '../state.js';

export default class RankingPage {
    async render() {
        return `
            <div class="page-container">
                <div class="page-header">
                    <h1><i class="fas fa-trophy"></i> Ranking Drama</h1>
                    <p>Drama terbaik pilihan penonton.</p>
                </div>
                <div class="drama-grid ranking-list" id="ranking-grid">
                    ${Loading()}
                </div>
            </div>
        `;
    }

    async afterRender() {
        const platform = stateManager.get('ui.currentPlatform') === 'all' ? 'radreel' : stateManager.get('ui.currentPlatform');
        const dramas = await apiService.fetch(platform, 'home');
        const grid = document.getElementById('ranking-grid');
        if (grid) {
            // Sort by rating mock
            const sorted = dramas.sort((a, b) => (b.rating || 0) - (a.rating || 0));
            grid.innerHTML = sorted.map((d, i) => `
                <div class="ranking-item">
                    <span class="rank-number">${i + 1}</span>
                    ${DramaCard(d)}
                </div>
            `).join('');
        }
    }
}
