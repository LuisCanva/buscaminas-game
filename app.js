// Inicialización de la Aplicación

document.addEventListener('DOMContentLoaded', () => {
    // Verificar si hay usuario logueado
    const currentUser = auth.getCurrentUser();
    
    if (currentUser) {
        // Redirigir al juego
        auth.redirectToGame();
    } else {
        // Mantener en login
        const loginScreen = document.getElementById('loginScreen');
        loginScreen.classList.add('active');
    }

    // Prevent context menu en las celdas del juego (para el click derecho)
    document.addEventListener('contextmenu', (e) => {
        if (e.target.classList.contains('cell')) {
            e.preventDefault();
        }
    });
});

// Service Worker para soporte offline (opcional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {
        // Service Worker no disponible, no es crítico
    });
}
