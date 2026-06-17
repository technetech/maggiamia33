import { auth, onAuthStateChanged, signOut } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    // Proteger ruta opcional (si Home requiere estar logueado)
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            // window.location.href = '/login.html'; // Descomentar si el home es privado
        } else {
            console.log("Usuario logueado en Home:", user.email);
            // Aquí podríamos mostrar la foto de perfil en el avatar
        }
    });

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await signOut(auth);
            window.location.href = '/login.html';
        });
    }
});
