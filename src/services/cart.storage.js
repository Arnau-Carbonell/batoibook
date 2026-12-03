// El carrito no se guarda en el servidor sino en el LocalStorage del navegador,
// así que sigue ahí al cerrar y volver a abrir la aplicación.
const KEY = 'batoibook-cart';

// Devuelve los libros guardados, o [] si no hay nada o lo guardado no es válido
export function getStoredCart() {
    try {
        const data = JSON.parse(localStorage.getItem(KEY));
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

export function storeCart(books) {
    try {
        localStorage.setItem(KEY, JSON.stringify(books));
    } catch {
        // Sin LocalStorage (modo privado, cuota llena...) el carrito sólo dura esta sesión
    }
}
