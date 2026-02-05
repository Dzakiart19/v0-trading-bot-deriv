import { apiService } from '../services/api.js';
import { DramaCard } from '../components/dramaCard.js';
import { Loading } from '../components/loading.js';
import { stateManager } from '../state.js';

export default class TrendingPage {
    async render() {
        return `
            <div class="page-container">
                <div class="page-header">
                    <h1><i class="fas fa-fire"></i> Drama Trending</h1>
                    <p>Drama paling populer minggu ini.</p>
                </div>
                <div class="drama-grid" id="trending-grid">
                    ${Loading()}
                </div>
            </div>
        `;
    }

    async afterRender() {
        const platform = stateManager.get('ui.currentPlatform') === 'all' ? 'radreel' : stateManager.get('ui.currentPlatform');
        const dramas = await apiService.fetch(platform, 'home'); // Assuming home has trending
        const grid = document.getElementById('trending-grid');
        if (grid) {
            grid.innerHTML = dramas.map(d => DramaCard(d)).join('');
        }
    }
}
