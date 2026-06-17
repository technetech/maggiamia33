import { onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    let currentUser = null;

    onAuthStateChanged(null, (user) => {
        if (!user) {
            window.location.href = '/';
        } else {
            currentUser = user;
        }
    });

    const newStoryBtn = document.getElementById('btn-novo-conto');
    if (newStoryBtn) {
        newStoryBtn.addEventListener('click', () => {
            if (!currentUser) return;
            alert("Modo Prueba: ¡Se ha simulado la creación de un cuento exitosamente!");
            window.location.href = '/biblioteca.html';
        });
    }
});
