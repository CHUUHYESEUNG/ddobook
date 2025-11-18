export interface Book {
  id: string;
  title: string;
  author?: string;
  readDate?: string;
  rating?: number;
  note?: string;
  coverImage: string; // base64 or file URI
  photos: string[]; // multiple file URIs or base64
  createdAt: string;
  updatedAt?: string;
}

export type BookFormData = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>;
