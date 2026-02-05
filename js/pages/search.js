import { apiService } from '../services/api.js';
import { DramaCard } from '../components/dramaCard.js';
import { Loading } from '../components/loading.js';

export default class SearchPage {
    constructor(params) {
        // params might contain q if passed from router
        // But SearchPage often gets query from URL ?q=...
        const urlParams = new URLSearchParams(window.location.hash.split('?')[1]);
        this.query = urlParams.get('q') || '';
    }

    async render() {
        return `
            <div class="page-container">
                <div class="page-header">
                    <h1>Hasil Pencarian: "${this.query}"</h1>
                    <p id="search-count">Mencari...</p>
                </div>
                <div class="drama-grid" id="search-grid">
                    ${Loading('Mencari drama...')}
                </div>
            </div>
        `;
    }

    async afterRender() {
        if (!this.query) {
            document.getElementById('search-grid').innerHTML = '<p>Masukkan kata kunci untuk mencari.</p>';
            return;
        }

        // Search in a few platforms that support it (mocking here)
        const platforms = ['radreel', 'netshort'];
        let results = [];

        for (const p of platforms) {
            const data = await apiService.fetch(p, 'home'); // Mock search
            results = results.concat(data.filter(d => d.title.toLowerCase().includes(this.query.toLowerCase())));
        }

        const grid = document.getElementById('search-grid');
        const count = document.getElementById('search-count');

        if (grid) {
            if (results.length > 0) {
                grid.innerHTML = results.map(d => DramaCard(d)).join('');
                count.innerText = `Ditemukan ${results.length} drama`;
            } else {
                grid.innerHTML = '<p>Tidak ditemukan drama dengan kata kunci tersebut.</p>';
                count.innerText = 'Tidak ada hasil.';
            }
        }
    }
}
