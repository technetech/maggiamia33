import { onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    onAuthStateChanged(null, (user) => {
        if (!user) {
            window.location.href = '/';
        } else {
            console.log("Modo Prueba: Biblioteca visual cargada para", user.uid);
            // En modo de prueba, simplemente dejamos que se muestre el contenido HTML estático
        }
    });
});
