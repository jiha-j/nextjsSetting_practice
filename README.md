# Next.js 로그인 페이지 예제 프로젝트

초보자를 위한 **Next.js + TypeScript + Tailwind CSS** 학습 프로젝트입니다.

## 🎯 프로젝트 개요

이 프로젝트는 Next.js 초보자가 기본적인 웹 애플리케이션 구조와 로그인 페이지 구현을 학습할 수 있도록 만들어졌습니다.

### 주요 특징
- ✅ **Next.js 15** App Router 사용
- ✅ **TypeScript**로 타입 안정성 확보
- ✅ **Tailwind CSS**로 모던한 UI 구현
- ✅ **반응형 디자인** (모바일/태블릿/데스크톱)
- ✅ **접근성(Accessibility)** 고려한 설계
- ✅ **상세한 한국어 주석** 포함

## 📸 스크린샷

### 홈페이지
- 그라데이션 배경과 소개 카드
- 로그인 페이지로 이동하는 버튼

### 로그인 페이지
- 이메일/비밀번호 입력 폼
- 유효성 검사 및 에러 메시지
- 로딩 상태 표시

## 🚀 빠른 시작

### 1. 필수 요구사항

- **Node.js** 18.0 이상
- **npm** 또는 **yarn**

### 2. 설치

```bash
# 패키지 설치
npm install

# 또는 yarn 사용
yarn install
```

### 3. 개발 서버 실행

```bash
npm run dev

# 또는 yarn 사용
yarn dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

### 4. 빌드 및 프로덕션 실행

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm run start
```

## 📁 프로젝트 구조

```
nextjs_page_Setting_ex_1/
├── app/                          # App Router (Next.js 13+)
│   ├── layout.tsx               # 전역 레이아웃
│   ├── page.tsx                 # 홈페이지 (/)
│   ├── globals.css              # 전역 스타일
│   └── login/
│       └── page.tsx             # 로그인 페이지 (/login)
│
├── components/                   # 재사용 가능한 컴포넌트
│   └── ui/
│       └── LoginForm.tsx        # 로그인 폼 컴포넌트
│
├── public/                       # 정적 파일
├── docs/                         # 문서
│   ├── PROJECT_STRUCTURE.md    # 프로젝트 구조 상세 설명
│   └── BEGINNER_GUIDE.md       # 초보자 학습 가이드
│
├── .eslintrc.json               # ESLint 설정
├── next.config.ts               # Next.js 설정
├── package.json                 # 의존성 및 스크립트
├── postcss.config.mjs           # PostCSS 설정
├── tailwind.config.ts           # Tailwind CSS 설정
└── tsconfig.json                # TypeScript 설정
```

## 📚 주요 파일 설명

### `app/layout.tsx`
- 모든 페이지에 공통으로 적용되는 루트 레이아웃
- HTML 구조와 메타데이터 정의
- 전역 스타일 import

### `app/page.tsx`
- 홈페이지 (/) 컴포넌트
- 프로젝트 소개 및 로그인 페이지 링크

### `app/login/page.tsx`
- 로그인 페이지 (/login) 컴포넌트
- LoginForm 컴포넌트를 렌더링하는 레이아웃

### `components/ui/LoginForm.tsx`
- 실제 로그인 폼 UI와 로직
- 이메일/비밀번호 입력 처리
- 폼 유효성 검사
- 로그인 시뮬레이션

### `app/globals.css`
- Tailwind CSS 레이어 import
- 커스텀 CSS 변수 및 유틸리티 클래스
- 전역 스타일 및 접근성 개선

## 🎓 학습 자료

### 초보자를 위한 가이드
- 📖 **[프로젝트 구조 설명](docs/PROJECT_STRUCTURE.md)**
  - Next.js App Router 이해하기
  - 파일 시스템 라우팅
  - 컴포넌트 구조
  - 설정 파일 설명

- 📖 **[초보자 학습 가이드](docs/BEGINNER_GUIDE.md)**
  - 단계별 학습 로드맵
  - 실습 예제
  - 자주 발생하는 문제 해결
  - 다음 학습 단계

### 코드 주석
모든 소스 코드에 **상세한 한국어 주석**이 포함되어 있습니다:
- 각 컴포넌트의 역할 설명
- 함수와 Hook의 동작 원리
- Tailwind CSS 클래스 상세 설명
- TypeScript 타입 설명

## 🔐 로그인 테스트

### 테스트 계정

```
이메일: test@example.com
비밀번호: password123
```

**참고:** 실제 인증 시스템이 아닌 프론트엔드 시뮬레이션입니다.

## 🛠️ 사용된 기술 스택

### 핵심 프레임워크
- **Next.js 15** - React 기반 풀스택 프레임워크
- **React 19** - UI 라이브러리
- **TypeScript** - 타입 안정성

### 스타일링
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **PostCSS** - CSS 처리 도구

### 개발 도구
- **ESLint** - 코드 품질 검사
- **TypeScript** - 정적 타입 체크

## 📝 주요 스크립트

```json
{
  "dev": "next dev",           // 개발 서버 실행
  "build": "next build",       // 프로덕션 빌드
  "start": "next start",       // 프로덕션 서버 실행
  "lint": "next lint"          // 코드 품질 검사
}
```

## 🌟 학습 포인트

이 프로젝트를 통해 다음을 배울 수 있습니다:

### 1. Next.js 기초
- App Router 사용법
- 파일 시스템 기반 라우팅
- 서버/클라이언트 컴포넌트 구분
- 메타데이터 설정

### 2. React 핵심 개념
- 컴포넌트 생성 및 재사용
- useState Hook으로 상태 관리
- 이벤트 핸들링
- 조건부 렌더링

### 3. TypeScript
- 기본 타입 정의
- 인터페이스 사용
- Props 타입 지정
- 이벤트 타입 처리

### 4. Tailwind CSS
- 유틸리티 클래스 사용
- 반응형 디자인 (responsive design)
- 커스텀 클래스 생성
- 다크 모드 지원 (준비됨)

### 5. 폼 처리
- 입력 필드 상태 관리
- 폼 유효성 검사
- 에러 메시지 표시
- 제출 처리

### 6. 접근성 (Accessibility)
- 시맨틱 HTML 사용
- ARIA 속성 적용
- 키보드 네비게이션
- 스크린 리더 지원

## 🔄 다음 단계

이 프로젝트를 마스터한 후 시도해볼 수 있는 것들:

### 초급
- [ ] About 페이지 추가
- [ ] 회원가입 페이지 만들기
- [ ] 다크 모드 구현
- [ ] 로딩 애니메이션 개선

### 중급
- [ ] 실제 백엔드 API 연동
- [ ] JWT 토큰 인증 구현
- [ ] 로컬 스토리지에 세션 저장
- [ ] 비밀번호 표시/숨김 토글
- [ ] "비밀번호 찾기" 기능

### 고급
- [ ] 서버 액션 사용
- [ ] 데이터베이스 연동 (Prisma)
- [ ] OAuth 소셜 로그인 (Google, GitHub)
- [ ] 이메일 인증
- [ ] 2단계 인증 (2FA)

## 🐛 문제 해결

### 개발 서버가 시작되지 않음
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
npm run dev
```

### 포트 3000이 이미 사용 중
```bash
# 다른 포트 사용
npm run dev -- -p 3001
```

### TypeScript 에러
```bash
# TypeScript 캐시 삭제
rm -rf .next
npm run dev
```

## 📖 참고 자료

### 공식 문서
- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)

### 추천 학습 자료
- [Next.js Learn 코스](https://nextjs.org/learn) - 공식 튜토리얼
- [React 베타 문서](https://react.dev/learn) - 최신 React 학습
- [Tailwind 플레이그라운드](https://play.tailwindcss.com/) - 실시간 스타일 테스트

## 🤝 기여

개선 사항이나 버그를 발견하셨나요?
- Issue 등록
- Pull Request 제출
- 피드백 환영합니다!

## 📄 라이선스

이 프로젝트는 학습 목적으로 자유롭게 사용 가능합니다.

## 💬 문의

프로젝트 관련 질문이나 피드백은 환영합니다!

---

**즐거운 코딩 되세요!** 🚀

Made with ❤️ for Next.js beginners
