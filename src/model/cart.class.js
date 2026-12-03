import Book from './book.class.js';
import { getStoredCart, storeCart } from '../services/cart.storage.js';

export default class Cart {
    constructor() {
        this.data = [];
    }

    // Recupera el carrito que había guardado en el LocalStorage
    populate() {
        this.data = getStoredCart().map(bookData => new Book(bookData));
    }

    // Cada cambio en el carrito se guarda para que no se pierda al cerrar
    save() {
        storeCart(this.data);
    }

    getBookById(bookId) {
        return this.data.find(book => book.id === bookId) ?? {};
    }

    addItem(book) {
        if (this.data.some(item => item.id === book.id)) {
            throw new Error(`El libro con id ${book.id} ya está en el carrito`);
        }
        const copy = new Book({ ...book });
        this.data.push(copy);
        this.save();
        return copy;
    }

    removeItem(bookId) {
        if (!this.data.some(book => book.id === bookId)) {
            throw new Error(`El libro con id ${bookId} no está en el carrito`);
        }
        this.data = this.data.filter(book => book.id !== bookId);
        this.save();
    }

    clear() {
        this.data = [];
        this.save();
    }

    toString() {
        return this.data.map(book => `ID: ${book.id}, Module Code: ${book.moduleCode}, Publisher: ${book.publisher}, Price: ${book.price}`).join('\n');
    }
}
