import { create } from 'zustand';
import { Book, Quote } from '../types/book';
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
  // Quote 관련 메서드
  addQuoteToBook: (bookId: string, quote: Quote) => Promise<void>;
  updateQuote: (bookId: string, quote: Quote) => Promise<void>;
  deleteQuote: (bookId: string, quoteId: string) => Promise<void>;
  getQuotesByBookId: (bookId: string) => Quote[];
  searchQuotes: (query: string) => Quote[];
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
        book.author?.toLowerCase().includes(lowerQuery) ||
        book.quotes?.some((quote) => quote.text.toLowerCase().includes(lowerQuery))
    );
  },

  // Quote 관련 메서드
  addQuoteToBook: async (bookId: string, quote: Quote) => {
    set({ isLoading: true, error: null });
    try {
      const { books } = get();
      const book = books.find((b) => b.id === bookId);
      if (!book) {
        throw new Error('책을 찾을 수 없습니다.');
      }

      const updatedBook = {
        ...book,
        quotes: [...(book.quotes || []), quote],
        updatedAt: new Date().toISOString(),
      };

      await storage.updateBook(updatedBook);
      const updatedBooks = await storage.getBooks();
      set({ books: updatedBooks, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '독서카드를 추가하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  updateQuote: async (bookId: string, quote: Quote) => {
    set({ isLoading: true, error: null });
    try {
      const { books } = get();
      const book = books.find((b) => b.id === bookId);
      if (!book) {
        throw new Error('책을 찾을 수 없습니다.');
      }

      const updatedQuotes = book.quotes?.map((q) => (q.id === quote.id ? quote : q)) || [];
      const updatedBook = {
        ...book,
        quotes: updatedQuotes,
        updatedAt: new Date().toISOString(),
      };

      await storage.updateBook(updatedBook);
      const updatedBooks = await storage.getBooks();
      set({ books: updatedBooks, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '독서카드를 수정하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  deleteQuote: async (bookId: string, quoteId: string) => {
    set({ isLoading: true, error: null });
    try {
      const { books } = get();
      const book = books.find((b) => b.id === bookId);
      if (!book) {
        throw new Error('책을 찾을 수 없습니다.');
      }

      const updatedQuotes = book.quotes?.filter((q) => q.id !== quoteId) || [];
      const updatedBook = {
        ...book,
        quotes: updatedQuotes,
        updatedAt: new Date().toISOString(),
      };

      await storage.updateBook(updatedBook);
      const updatedBooks = await storage.getBooks();
      set({ books: updatedBooks, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : '독서카드를 삭제하는데 실패했습니다.',
        isLoading: false,
      });
      throw error;
    }
  },

  getQuotesByBookId: (bookId: string) => {
    const { books } = get();
    const book = books.find((b) => b.id === bookId);
    return book?.quotes || [];
  },

  searchQuotes: (query: string) => {
    const { books } = get();
    if (!query.trim()) {
      return books.flatMap((book) => book.quotes || []);
    }

    const lowerQuery = query.toLowerCase();
    const allQuotes: Quote[] = [];

    books.forEach((book) => {
      if (book.quotes) {
        const matchingQuotes = book.quotes.filter((quote) =>
          quote.text.toLowerCase().includes(lowerQuery)
        );
        allQuotes.push(...matchingQuotes);
      }
    });

    return allQuotes;
  },
}));
