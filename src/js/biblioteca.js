import { auth, db, getDocs, collection, query, where, onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    // Proteger ruta
    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = '/login.html';
        } else {
            loadUserStories(user.uid);
        }
    });

    async function loadUserStories(userId) {
        try {
            const q = query(collection(db, "stories"), where("userId", "==", userId));
            const querySnapshot = await getDocs(q);
            const storiesList = [];
            querySnapshot.forEach((doc) => {
                storiesList.push({ id: doc.id, ...doc.data() });
            });
            console.log("Cuentos cargados:", storiesList);
            // Aquí se renderizarían los cuentos en el DOM (biblioteca.html)
            // Por ejemplo, seleccionando el contenedor y añadiendo HTML dinámicamente.
        } catch (error) {
            console.error("Error al cargar cuentos:", error);
        }
    }
});
