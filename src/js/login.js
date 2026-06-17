import { onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const googleBtn = document.getElementById('google-login-btn');

    // Comprobar si ya está logueado en modo mock
    onAuthStateChanged(null, (user) => {
        if (user) {
            window.location.href = '/home.html';
        }
    });

    // Función de inicio de sesión falsa
    const doMockLogin = () => {
        localStorage.setItem('mockUser', 'usuario_prueba@magia.com');
        window.location.href = '/home.html';
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            doMockLogin();
        });
    }

    if (googleBtn) {
        googleBtn.addEventListener('click', () => {
            doMockLogin();
        });
    }
});
