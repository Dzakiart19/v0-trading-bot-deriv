
import PlatformSwitcher from './platformSwitcher.js';

class Header {
    constructor(container) {
        this.container = container;
        this.platformSwitcher = new PlatformSwitcher();
    }

    render() {
        this.container.innerHTML = `
            <nav class="main-nav">
                <div class="logo">
                    <a href="#/home">Dramain Aja</a>
                </div>
                <ul class="nav-links">
                    <li><a href="#/home">Home</a></li>
                    <li><a href="#/trending">Trending</a></li>
                    <li><a href="#/new">New</a></li>
                    <li><a href="#/ranking">Rank</a></li>
                    <li><a href="#/platforms">Platforms</a></li>
                </ul>
                <div class="search-and-platform">
                    <div class="search-bar">
                        <input type="text" placeholder="Search...">
                        <button><i class="fas fa-search"></i></button>
                    </div>
                    ${this.platformSwitcher.render()}
                </div>
            </nav>
        `;
    }
}

export default Header;
