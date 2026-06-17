// Archivo de configuración temporal (Modo de Prueba Local)
// Hemos desactivado la conexión real a Firebase para que no tire errores de API KEY.
// Cuando estés listo para conectar la base de datos real, volveremos a poner el código aquí.

export const auth = null;
export const db = null;
export const googleProvider = null;

// Simulamos la verificación de sesión usando el almacenamiento del navegador
export const onAuthStateChanged = (authObj, callback) => {
    const user = localStorage.getItem('mockUser');
    // Si hay un usuario guardado, devolvemos un objeto de prueba, si no, nulo
    callback(user ? { email: user, uid: 'test-uid-123' } : null);
};

// Simulamos cerrar sesión
export const signOut = async () => {
    localStorage.removeItem('mockUser');
};
