import { create } from 'zustand';
import { Book } from '../types/book';
import { storage } from '../utils/storage';

interface BooksStore {
  books: Book[];
  isLoading: boolean;
  error: string | null;
  loadBooks: () => Promise<void>;
  addBook: (book: Book) => Promise<void>;
  updateBook: (book: Book) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  getBookById: (id: string) => Book | undefined;
  searchBooks: (query: string) => Book[];
}

export const useBooksStore = create<BooksStore>((set, get) => ({
  books: [],
  isLoading: false,
  error: null,

  loadBooks: async () => {
    set({ isLoading: true, error: null });
    try {
      const books = await storage.getBooks();
      set({ books, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '책을 불러오는데 실패했습니다.',
        isLoading: false,
      });
    }
  },

  addBook: async (book: Book) => {
    set({ isLoading: true, error: null });
    try {
      await storage.addBook(book);
      const books = await storage.getBooks();
      set({ books, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '책을 추가하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  updateBook: async (book: Book) => {
    set({ isLoading: true, error: null });
    try {
      await storage.updateBook(book);
      const books = await storage.getBooks();
      set({ books, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '책을 수정하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  deleteBook: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await storage.deleteBook(id);
      const books = await storage.getBooks();
      set({ books, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '책을 삭제하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  getBookById: (id: string) => {
    const { books } = get();
    return books.find((book) => book.id === id);
  },

  searchBooks: (query: string) => {
    const { books } = get();
    if (!query.trim()) return books;

    const lowerQuery = query.toLowerCase();
    return books.filter(
      (book) =>
        book.title.toLowerCase().includes(lowerQuery) ||
        book.author?.toLowerCase().includes(lowerQuery)
    );
  },
}));
