import AsyncStorage from '@react-native-async-storage/async-storage';
import { Book } from '../types/book';

const STORAGE_KEY = 'ddobook_books';

export const storage = {
  async getBooks(): Promise<Book[]> {
    try {
      const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (error) {
      console.error('Error loading books:', error);
      return [];
    }
  },

  async saveBooks(books: Book[]): Promise<void> {
    try {
      const jsonValue = JSON.stringify(books);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (error) {
      console.error('Error saving books:', error);
      throw error;
    }
  },

  async addBook(book: Book): Promise<void> {
    const books = await this.getBooks();
    books.push(book);
    await this.saveBooks(books);
  },

  async updateBook(updatedBook: Book): Promise<void> {
    const books = await this.getBooks();
    const index = books.findIndex((book) => book.id === updatedBook.id);
    if (index !== -1) {
      books[index] = updatedBook;
      await this.saveBooks(books);
    }
  },

  async deleteBook(id: string): Promise<void> {
    const books = await this.getBooks();
    const filteredBooks = books.filter((book) => book.id !== id);
    await this.saveBooks(filteredBooks);
  },

  async getBookById(id: string): Promise<Book | undefined> {
    const books = await this.getBooks();
    return books.find((book) => book.id === id);
  },
};
