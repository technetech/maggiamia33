import { onAuthStateChanged, signOut } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    onAuthStateChanged(null, (user) => {
        if (!user) {
            window.location.href = '/'; 
        } else {
            console.log("Mock Usuario logueado:", user.email);
        }
    });

    // Botón de cerrar sesión (si decides agregar uno en el header luego)
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await signOut();
            window.location.href = '/';
        });
    }
});
