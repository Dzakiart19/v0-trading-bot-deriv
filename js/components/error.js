export const Error = (message = 'Terjadi kesalahan') => `
    <div class="error-container">
        <i class="fas fa-exclamation-triangle"></i>
        <h3>Ups!</h3>
        <p>${message}</p>
        <button onclick="location.reload()" class="btn-retry">Coba Lagi</button>
    </div>
`;
