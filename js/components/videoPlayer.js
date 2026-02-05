export class VideoPlayer {
    constructor(videoUrl) {
        this.videoUrl = videoUrl;
    }

    render() {
        return `
            <div class="video-player-container">
                <video id="video-element" controls playsinline></video>
            </div>
        `;
    }

    afterRender() {
        const video = document.getElementById('video-element');
        if (!video) return;

        if (Hls.isSupported() && this.videoUrl.includes('.m3u8')) {
            const hls = new Hls();
            hls.loadSource(this.videoUrl);
            hls.attachMedia(video);
            hls.on(Hls.Events.MANIFEST_PARSED, () => {
                video.play().catch(() => {});
            });
        } else {
            video.src = this.videoUrl;
            video.addEventListener('loadedmetadata', () => {
                video.play().catch(() => {});
            });
        }
    }
}
