import { API_CONFIG } from '../config.js';

export default class PlatformsPage {
    async render() {
        const platforms = Object.entries(API_CONFIG.platforms);

        return `
            <div class="page-container">
                <div class="page-header">
                    <h1><i class="fas fa-server"></i> Platform Tersedia</h1>
                    <p>Total ${platforms.length} platform yang terintegrasi dengan Dramain Aja.</p>
                </div>

                <div class="platforms-grid">
                    ${platforms.map(([id, config]) => `
                        <div class="platform-card">
                            <div class="platform-icon"><i class="fas fa-play-circle"></i></div>
                            <h3>${config.name}</h3>
                            <p>${id.toUpperCase()} API Source</p>
                            <div class="platform-stats">
                                <span><i class="fas fa-film"></i> 200+ Drama</span>
                                <span><i class="fas fa-check-circle"></i> Active</span>
                            </div>
                            <button class="btn-select-platform" data-id="${id}">Pilih Platform</button>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    afterRender() {
        const buttons = document.querySelectorAll('.btn-select-platform');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                // In a real app, this might set the platform filter and go home
                window.location.hash = '#/home';
                // We'd need to trigger the platform switcher change here too
                import('../state.js').then(({ stateManager }) => {
                    stateManager.set('ui.currentPlatform', id);
                });
            });
        });
    }
}
