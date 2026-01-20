
class HomePage {
    constructor(container) {
        this.container = container;
    }

    render() {
        this.container.innerHTML = `
            <div class="home-page">
                <section class="hero-section">
                    <div class="hero-content">
                        <h1>Welcome to Dramain Aja</h1>
                        <p>Your one-stop destination for the best multi-platform dramas.</p>
                    </div>
                </section>

                <section class="drama-row">
                    <h2>Trending Now</h2>
                    <div class="drama-grid" id="trending-grid">
                        <!-- Drama cards will be rendered here -->
                        <p>Loading trending dramas...</p>
                    </div>
                </section>

                <section class="drama-row">
                    <h2>New Releases</h2>
                    <div class="drama-grid" id="new-releases-grid">
                        <!-- Drama cards will be rendered here -->
                        <p>Loading new releases...</p>
                    </div>
                </section>

                <section class="drama-row">
                    <h2>Recommended for You</h2>
                    <div class="drama-grid" id="recommended-grid">
                        <!-- Drama cards will be rendered here -->
                        <p>Loading recommendations...</p>
                    </div>
                </section>
            </div>
        `;
    }
}

export default HomePage;
