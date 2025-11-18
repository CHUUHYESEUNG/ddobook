export interface Book {
  id: string;
  title: string;
  author?: string;
  readDate?: string;
  rating?: number;
  note?: string;
  coverImage: string; // base64 or file URI
  photos: string[]; // multiple file URIs or base64
  quotes?: Quote[]; // 독서카드 목록
  createdAt: string;
  updatedAt?: string;
}

export interface Quote {
  id: string;
  bookId: string;
  text: string; // OCR로 인식된 텍스트
  originalImage: string; // 원본 사진
  cardImage?: string; // 생성된 독서카드 이미지
  template: QuoteTemplate; // 사용된 템플릿
  customization?: QuoteCustomization; // 커스터마이징 설정
  page?: number; // 페이지 번호 (선택)
  createdAt: string;
  updatedAt?: string;
}

export type QuoteTemplate = 'minimal' | 'vintage' | 'modern' | 'instagram';

export interface QuoteCustomization {
  fontFamily?: string;
  fontSize?: number;
  textColor?: string;
  backgroundColor?: string;
  includeBookInfo?: boolean; // 책 제목/저자 포함 여부
}

export type BookFormData = Omit<Book, 'id' | 'createdAt' | 'updatedAt'>;
