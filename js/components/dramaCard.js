export const DramaCard = (drama) => {
    return `
        <a href="#/drama/${drama.platform}-${drama.id}" class="drama-card">
            <div class="card-image">
                <img src="${drama.cover}" alt="${drama.title}" loading="lazy">
                <div class="card-overlay">
                    <span class="platform-badge">${drama.platform.toUpperCase()}</span>
                    ${drama.rating ? `<span class="rating"><i class="fas fa-star"></i> ${drama.rating}</span>` : ''}
                </div>
            </div>
            <div class="card-info">
                <h3 class="card-title">${drama.title}</h3>
            </div>
        </a>
    `;
};
