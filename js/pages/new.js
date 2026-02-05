import { apiService } from '../services/api.js';
import { DramaCard } from '../components/dramaCard.js';
import { Loading } from '../components/loading.js';
import { stateManager } from '../state.js';

export default class NewPage {
    async render() {
        return `
            <div class="page-container">
                <div class="page-header">
                    <h1><i class="fas fa-calendar-plus"></i> Rilis Terbaru</h1>
                    <p>Temukan drama terbaru yang baru saja rilis.</p>
                </div>
                <div class="drama-grid" id="new-grid">
                    ${Loading()}
                </div>
            </div>
        `;
    }

    async afterRender() {
        const platform = stateManager.get('ui.currentPlatform') === 'all' ? 'dotdrama' : stateManager.get('ui.currentPlatform');
        const dramas = await apiService.fetch(platform, platform === 'dotdrama' ? 'list' : 'home');
        const grid = document.getElementById('new-grid');
        if (grid) {
            grid.innerHTML = dramas.map(d => DramaCard(d)).join('');
        }
    }
}
