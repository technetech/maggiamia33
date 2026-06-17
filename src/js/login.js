import { auth, googleProvider, signInWithEmailAndPassword, signInWithPopup, onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const googleBtn = document.getElementById('google-login-btn');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    // Comprobar si ya está logueado
    onAuthStateChanged(auth, (user) => {
        if (user) {
            window.location.href = '/index.html'; // Redirigir si ya hay sesión
        }
    });

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = emailInput.value;
            const password = passwordInput.value;
            try {
                await signInWithEmailAndPassword(auth, email, password);
                window.location.href = '/index.html';
            } catch (error) {
                console.error("Error logging in:", error);
                alert("Error al iniciar sesión: " + error.message);
            }
        });
    }

    if (googleBtn) {
        googleBtn.addEventListener('click', async () => {
            try {
                await signInWithPopup(auth, googleProvider);
                window.location.href = '/index.html';
            } catch (error) {
                console.error("Google login error:", error);
                alert("Error con Google Login: " + error.message);
            }
        });
    }
});
