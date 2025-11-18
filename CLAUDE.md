📘 📄 ddobook 기획서 + 개발 명세 (클로드용 프롬프트)

이 문서 안의 모든 내용을 기반으로 React Native + TypeScript + NativeWind 앱 전체 코드를 구현해줘.

⸻

1. 📛 프로젝트 개요

앱 이름

ddobook (또북)
“책 표지 + 내용 사진을 간단하게 찍어 저장하는 초간단 독서 기록 앱”

목적
	•	사용자가 책을 읽으면서 표지 + 인상 깊은 부분을 바로 사진으로 저장
	•	텍스트 재정리 없이 “사진 기반 독서 기록”
	•	가벼운 회고와 메모 가능
	•	완전 로컬 앱 (AsyncStorage 기반)

개발 스택
	•	React Native
	•	TypeScript
	•	NativeWind (Tailwind 스타일링)
	•	React Navigation (Stack)
	•	AsyncStorage
	•	expo-image-picker 또는 react-native-image-picker 중 적합한 것
	•	zustand (상태 관리)

⸻

2. 📱 핵심 기능

1) 책 목록 화면 (Home)
	•	저장된 책 리스트(카드 형태)
	•	표지 사진 미리보기(썸네일)
	•	제목, 저자, 별점(또는 이모지)
	•	검색창(제목 필터)
	•	상단/하단 Floating Action Button → “책 추가”

2) 책 추가/수정 화면

입력 요소:
	•	제목(필수)
	•	저자(선택)
	•	읽은 날짜
	•	메모(짧게)
	•	별점 또는 이모지
	•	표지 사진 1개 업로드
	•	내용 사진 여러 장 업로드 (갤러리 → 멀티 업로드)

기능:
	•	새 책 저장
	•	기존 책 수정 모드 (id 기반)
	•	AsyncStorage에 저장

3) 책 상세 화면
	•	크게 표시된 표지 이미지
	•	제목 / 저자 / 날짜 / 별점 / 메모 표시
	•	내용 사진을 **그리드(3x3)**로 저장
	•	사진 클릭 시 전체 화면 뷰어 Modal
	•	우상단에 “수정하기” 버튼
	•	삭제 버튼

⸻

3. 📦 데이터 모델 (중요)

AsyncStorage key: ddobook_books

export interface Book {
  id: string;
  title: string;
  author?: string;
  readDate?: string;
  rating?: number;
  note?: string;
  coverImage: string;     // base64 or file URI
  photos: string[];       // multiple file URIs or base64
  createdAt: string;
  updatedAt?: string;
}

AsyncStorage에는 Book[] 형태로 저장된다.

⸻

4. 🏗️ 프로젝트 구조 (클로드가 이렇게 생성하도록)

ddobook/
 └─ src/
     ├─ components/
     │    ├─ BookCard.tsx
     │    ├─ ImageGrid.tsx
     │    └─ FullScreenImageModal.tsx
     │
     ├─ screens/
     │    ├─ HomeScreen.tsx
     │    ├─ AddBookScreen.tsx
     │    └─ BookDetailScreen.tsx
     │
     ├─ store/
     │    └─ useBooksStore.ts
     │
     ├─ navigation/
     │    └─ RootNavigator.tsx
     │
     ├─ utils/
     │    └─ storage.ts
     │
     ├─ types/
     │    └─ book.ts
     │
     └─ App.tsx


⸻

5. 📚 Navigation 구조

Expo Router 활용해줘.

HomeScreen → BookDetailScreen → AddBookScreen

	•	AddBookScreen은 신규/수정 두 모드 운영
	•	route.params.mode = “create” | “edit”
	•	route.params.bookId

⸻

6. 🌄 이미지 업로드 명세

expo-image-picker 또는 react-native-image-picker 중 하나 선정하여 아래 기능 구현하도록 요청:

이미지 처리 요구
	•	표지사진 1장: 단일 picker
	•	내용사진 여러 장: multi-select 가능
	•	저장 시 base64 또는 file URI 저장
	•	이미지 압축 옵션 사용(품질 0.7 정도)

⸻

7. 🪝 상태 관리(store)

zustand 기반:

기능:
	•	loadBooks()
	•	addBook()
	•	updateBook()
	•	deleteBook()
	•	getBookById()

구조:

interface BooksStore {
  books: Book[];
  loadBooks: () => Promise<void>;
  addBook: (book: Book) => Promise<void>;
  updateBook: (book: Book) => Promise<void>;
  deleteBook: (id: string) => Promise<void>;
  getBookById: (id: string) => Book | undefined;
}


⸻

8. 📑 화면 상세 요구사항

HomeScreen
	•	리스트를 FlatList로 렌더링
	•	BookCard 레이아웃:
	•	표지(80x120)
	•	제목
	•	저자
	•	별점
	•	검색 필터 기능
	•	추가 버튼(FAB)

⸻

AddBookScreen

폼 항목:
	•	TextInput: 제목, 저자
	•	Date picker
	•	Memo 입력
	•	Rating 입력(1~5 또는 이모지)
	•	이미지 선택 버튼(표지)
	•	이미지 선택 버튼(내용 사진 여러 장)
	•	저장 버튼

UI:
	•	NativeWind로 basic tailwind 구성 (p-4, gap-4)

⸻

BookDetailScreen
	•	큰 표지 이미지
	•	제목 / 저자 / 날짜
	•	rating 이모지
	•	note
	•	내용 사진 3열 그리드
	•	사진 클릭 → 전체 화면 모달
	•	수정 버튼(nav)
	•	삭제 버튼

⸻

9. 🎨 스타일 가이드 (NativeWind)

기본 스타일:
	•	배경: bg-white
	•	카드: rounded-xl shadow p-4
	•	버튼: bg-blue-500 text-white rounded-lg p-3
	•	제목: text-xl font-bold
	•	입력창: border rounded-lg p-3

⸻

10. 🔧 개발 규칙
	1.	TypeScript 타입 정의 강제
	2.	비즈니스 로직은 store에서 처리
	3.	모든 화면은 SafeAreaView 기반
	4.	이미지 picker는 별도 util로 분리
	5.	AsyncStorage 접근은 utils/storage.ts 로 분리

⸻

11. 📝 클로드가 생성해야 하는 코드 요청

클로드에게 다음을 모두 포함해 구현하도록 지시:

1) 프로젝트 전체 코드
	•	모든 .tsx 파일
	•	zustand store
	•	navigation
	•	AsyncStorage 유틸
	•	types
	•	components

2) Tailwind 설정
	•	nativewind.config.js
	•	tailwind.config.js

3) 이미지 업로드 util

4) 동작하는 MVP 수준의 완전한 빌드 가능한 앱

5) BooksStore 테스트용 seed 데이터(optional)

⸻

12. ✔️ 최종 요청 문장

위 모든 스펙을 기반으로 React Native + TypeScript + NativeWind 앱 전체 코드를 생성해줘.
파일 구조대로 모든 파일을 완성해주고, 내가 복사해 붙여넣기만 하면 바로 동작하도록 구현해줘.
앱 이름은 ddobook이며, AsyncStorage 기반 완전 로컬 독서 기록 앱으로 만들어줘.