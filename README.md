# 또북 (ddobook)

> 책 표지 + 내용 사진을 간단하게 찍어 저장하는 초간단 독서 기록 앱

또북은 사진 기반의 독서 기록 앱입니다. 책을 읽으면서 표지와 인상 깊은 부분을 바로 사진으로 저장하고, 간단한 메모와 별점을 남길 수 있습니다.

## 주요 기능

### 📚 책 관리
- 책 표지 사진과 내용 사진 저장
- 제목, 저자, 읽은 날짜 기록
- 별점(1-5점) 평가
- 간단한 메모 작성

### 🔍 검색
- 제목과 저자로 빠른 검색
- 실시간 검색 필터링

### 📷 이미지
- 갤러리에서 사진 선택
- 카메라로 직접 촬영
- 내용 사진 여러 장 추가
- 전체 화면으로 사진 확대 보기

### 💾 로컬 저장
- 완전 오프라인 동작
- AsyncStorage 기반 데이터 저장
- 별도의 서버나 로그인 불필요

## 기술 스택

- **React Native** - 크로스 플랫폼 모바일 앱
- **TypeScript** - 타입 안정성
- **Expo** - 개발 및 빌드 플랫폼
- **Expo Router** - 파일 기반 네비게이션
- **NativeWind** - Tailwind CSS 스타일링
- **Zustand** - 상태 관리
- **AsyncStorage** - 로컬 데이터 저장
- **Expo Image Picker** - 이미지 선택/촬영

## 시작하기

### 필수 요구사항

- Node.js 18 이상
- npm 또는 yarn
- Expo CLI (선택사항)

### 설치

```bash
# 의존성 설치
npm install

# 개발 서버 시작
npm start
```

### 실행

```bash
# iOS 시뮬레이터에서 실행
npm run ios

# Android 에뮬레이터에서 실행
npm run android

# 웹 브라우저에서 실행
npm run web
```

## 프로젝트 구조

```
ddobook/
├── app/                    # Expo Router 라우트
│   ├── _layout.tsx        # 루트 레이아웃
│   ├── index.tsx          # 홈 화면 (책 목록)
│   ├── add-book.tsx       # 책 추가/수정 화면
│   └── book/
│       └── [id].tsx       # 책 상세 화면
├── src/
│   ├── components/        # 재사용 컴포넌트
│   │   ├── BookCard.tsx
│   │   ├── ImageGrid.tsx
│   │   └── FullScreenImageModal.tsx
│   ├── screens/           # 화면 컴포넌트
│   │   ├── HomeScreen.tsx
│   │   ├── AddBookScreen.tsx
│   │   └── BookDetailScreen.tsx
│   ├── store/             # Zustand 스토어
│   │   └── useBooksStore.ts
│   ├── types/             # TypeScript 타입 정의
│   │   └── book.ts
│   └── utils/             # 유틸리티 함수
│       ├── storage.ts
│       └── imagePicker.ts
├── assets/                # 이미지, 폰트 등
├── app.json              # Expo 설정
├── package.json
└── tsconfig.json
```

## 화면 설명

### 홈 화면 (HomeScreen)
- 저장된 책 목록을 카드 형태로 표시
- 검색창으로 제목/저자 필터링
- FAB(+) 버튼으로 새 책 추가

### 책 추가/수정 화면 (AddBookScreen)
- 책 표지 사진 업로드 (필수)
- 제목, 저자, 읽은 날짜 입력
- 별점 선택 (1-5점)
- 메모 작성
- 내용 사진 여러 장 추가

### 책 상세 화면 (BookDetailScreen)
- 큰 표지 이미지 표시
- 책 정보 (제목, 저자, 날짜, 별점, 메모)
- 내용 사진 그리드 (3열)
- 사진 클릭 시 전체 화면 뷰어
- 수정/삭제 기능

## 빌드 및 배포

### 개발 빌드

```bash
# Android APK
npm run prebuild
eas build --platform android --profile development

# iOS
npm run prebuild
eas build --platform ios --profile development
```

### 프로덕션 빌드

```bash
# Android
eas build --platform android --profile production

# iOS
eas build --platform ios --profile production
```

## 라이선스

MIT License

## 개발자

ddobook - 사진 기반 독서 기록 앱

---

Made with ❤️ using React Native & Expo
