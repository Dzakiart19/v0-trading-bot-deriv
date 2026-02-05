import { apiService } from '../services/api.js';
import { VideoPlayer } from '../components/videoPlayer.js';
import { Loading } from '../components/loading.js';
import { Error } from '../components/error.js';

export default class PlayerPage {
    constructor(params) {
        const [platform, id] = params.id.split('-');
        this.platform = platform;
        this.id = id;
        this.ep = params.ep;
    }

    async render() {
        return `
            <div class="player-page">
                <div id="video-player-root">
                    ${Loading('Mempersiapkan video...')}
                </div>
                <div class="player-info-container">
                    <div class="player-main-info">
                        <h1 id="playing-title">Memuat...</h1>
                        <p id="playing-ep">Episode ${this.ep}</p>
                    </div>
                    <div class="player-actions">
                        <button class="btn-action"><i class="fas fa-share-alt"></i> Share</button>
                        <button class="btn-action"><i class="fas fa-download"></i> Download</button>
                    </div>
                </div>

                <div class="next-episodes-section">
                    <h3>Episode Lainnya</h3>
                    <div class="next-episodes-list" id="other-episodes">
                        <!-- Filled after render -->
                    </div>
                </div>
            </div>
        `;
    }

    async afterRender() {
        try {
            // Fetch video URL
            const playData = await apiService.fetch(this.platform, 'play', { id: this.id, ep: this.ep });
            const drama = await apiService.fetch(this.platform, 'detail', { id: this.id });

            document.getElementById('playing-title').innerText = drama.title;

            // Render Video Player
            const playerRoot = document.getElementById('video-player-root');
            const player = new VideoPlayer(playData.videoUrl);
            playerRoot.innerHTML = player.render();
            player.afterRender();

            // Render other episodes
            const otherEpContainer = document.getElementById('other-episodes');
            otherEpContainer.innerHTML = (drama.episodes || []).map(ep => `
                <a href="#/play/${this.platform}-${this.id}/episode/${ep.id}" class="next-ep-card ${ep.id == this.ep ? 'active' : ''}">
                    <div class="next-ep-thumb">
                        <img src="${drama.cover}" alt="${ep.title}">
                    </div>
                    <div class="next-ep-info">
                        <span>${ep.title}</span>
                    </div>
                </a>
            `).join('');

        } catch (e) {
            document.getElementById('video-player-root').innerHTML = Error(e.message);
        }
    }
}
