import { apiService } from '../services/api.js';
import { Loading } from '../components/loading.js';
import { Error } from '../components/error.js';

export default class DetailPage {
    constructor(params) {
        const [platform, id] = params.id.split('-');
        this.platform = platform;
        this.id = id;
    }

    async render() {
        return `
            <div id="detail-content">
                ${Loading('Memuat detail drama...')}
            </div>
        `;
    }

    async afterRender() {
        try {
            const drama = await apiService.fetch(this.platform, 'detail', { id: this.id });
            const container = document.getElementById('detail-content');

            container.innerHTML = `
                <div class="detail-page">
                    <div class="detail-hero" style="background-image: linear-gradient(to bottom, rgba(0,0,0,0.5), #0d1117), url(${drama.cover})">
                        <div class="detail-hero-content">
                            <div class="detail-poster">
                                <img src="${drama.cover}" alt="${drama.title}">
                            </div>
                            <div class="detail-info">
                                <span class="platform-badge">${drama.platform.toUpperCase()}</span>
                                <h1>${drama.title}</h1>
                                <div class="meta-data">
                                    <span><i class="fas fa-star"></i> ${drama.rating || '8.5'}</span>
                                    <span>2023</span>
                                    <span>Ongoing</span>
                                </div>
                                <p class="description">${drama.description || 'Tidak ada deskripsi tersedia.'}</p>
                                <div class="detail-actions">
                                    <a href="#/play/${this.platform}-${this.id}/episode/1" class="btn-play">
                                        <i class="fas fa-play"></i> Tonton Sekarang
                                    </a>
                                    <button class="btn-wishlist"><i class="fas fa-plus"></i> Tambah List</button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="episodes-section">
                        <h2>Episode</h2>
                        <div class="episodes-grid">
                            ${(drama.episodes || []).map(ep => `
                                <a href="#/play/${this.platform}-${this.id}/episode/${ep.id}" class="episode-card">
                                    <div class="ep-thumbnail">
                                        <img src="${drama.cover}" alt="${ep.title}">
                                        <div class="ep-play-overlay"><i class="fas fa-play"></i></div>
                                    </div>
                                    <div class="ep-info">
                                        <span class="ep-title">${ep.title}</span>
                                        <span class="ep-duration">${ep.duration || '02:00'}</span>
                                    </div>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </div>
            `;
        } catch (e) {
            document.getElementById('detail-content').innerHTML = Error(e.message);
        }
    }
}
