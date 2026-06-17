import { auth, db, addDoc, collection, onAuthStateChanged } from './firebase-config.js';

document.addEventListener('DOMContentLoaded', () => {
    let currentUser = null;

    onAuthStateChanged(auth, (user) => {
        if (!user) {
            window.location.href = '/login.html';
        } else {
            currentUser = user;
        }
    });

    const newStoryBtn = document.getElementById('btn-novo-conto');
    if (newStoryBtn) {
        newStoryBtn.addEventListener('click', async () => {
            if (!currentUser) return;
            
            // Simulación de captura de datos (en el futuro se conectaría a un formulario modal)
            const mockStory = {
                title: "Nuevo Cuento Mágico",
                description: "Una historia generada en Maggia.",
                userId: currentUser.uid,
                createdAt: new Date()
            };

            try {
                const docRef = await addDoc(collection(db, "stories"), mockStory);
                alert("Cuento creado exitosamente con ID: " + docRef.id);
                window.location.href = '/biblioteca.html'; // Ir a la biblioteca para verlo
            } catch (error) {
                console.error("Error al crear cuento:", error);
                alert("Error al crear cuento: " + error.message);
            }
        });
    }
});
