# Next.js 프로젝트 구조 설명서

## 📁 전체 프로젝트 구조

```
nextjs_page_Setting_ex_1/
├── app/                      # App Router: 페이지와 레이아웃을 관리하는 핵심 폴더
│   ├── layout.tsx           # 전역 레이아웃: 모든 페이지에 공통으로 적용되는 구조
│   ├── page.tsx             # 홈 페이지 (루트 경로 '/')
│   ├── login/               # 로그인 페이지 폴더
│   │   └── page.tsx         # 로그인 페이지 (/login 경로)
│   └── globals.css          # 전역 CSS 스타일
│
├── components/              # 재사용 가능한 UI 컴포넌트들
│   └── ui/                  # UI 관련 컴포넌트 모음
│       └── LoginForm.tsx    # 로그인 폼 컴포넌트
│
├── public/                  # 정적 파일 (이미지, 아이콘 등)
│   └── favicon.ico          # 웹사이트 아이콘
│
├── docs/                    # 프로젝트 문서
│   ├── PROJECT_STRUCTURE.md # 이 파일
│   └── BEGINNER_GUIDE.md    # 초보자 가이드
│
├── .eslintrc.json           # ESLint 설정 (코드 품질 검사)
├── .gitignore               # Git에서 제외할 파일 목록
├── next.config.ts           # Next.js 설정 파일
├── package.json             # 프로젝트 의존성 및 스크립트
├── postcss.config.mjs       # PostCSS 설정 (CSS 처리 도구)
├── tailwind.config.ts       # Tailwind CSS 설정
└── tsconfig.json            # TypeScript 설정
```

---

## 🎯 핵심 디렉토리 상세 설명

### 1️⃣ `app/` 디렉토리 (App Router)

Next.js 13+ 버전의 **App Router** 방식을 사용합니다.

#### **왜 App Router를 사용하나요?**
- **파일 시스템 기반 라우팅**: 폴더와 파일 이름이 URL 경로가 됩니다
- **서버 컴포넌트 기본**: 성능이 더 좋고 SEO에 유리합니다
- **레이아웃 공유**: 여러 페이지가 같은 레이아웃을 공유할 수 있습니다

#### **주요 파일들:**

**`layout.tsx` (루트 레이아웃)**
- 모든 페이지에 공통으로 적용되는 HTML 구조
- `<html>`, `<body>` 태그를 포함
- 네비게이션, 푸터 같은 공통 요소를 배치
- 한 번만 로드되고 페이지 전환 시 유지됨

**`page.tsx` (페이지 컴포넌트)**
- 실제 페이지 내용을 담당
- 폴더 경로에 따라 URL이 결정됨
  - `app/page.tsx` → `/` (홈페이지)
  - `app/login/page.tsx` → `/login` (로그인 페이지)
  - `app/about/page.tsx` → `/about` (어바웃 페이지)

**`globals.css` (전역 스타일)**
- 전체 애플리케이션에 적용되는 CSS
- Tailwind CSS의 기본 설정 포함
- 커스텀 CSS 변수 및 전역 스타일 정의

---

### 2️⃣ `components/` 디렉토리

재사용 가능한 UI 컴포넌트들을 저장합니다.

#### **왜 컴포넌트를 분리하나요?**
- **재사용성**: 같은 UI를 여러 페이지에서 사용 가능
- **유지보수**: 한 곳만 수정하면 모든 곳에 반영
- **테스트**: 개별 컴포넌트를 독립적으로 테스트 가능
- **코드 정리**: 페이지 코드가 간결해짐

#### **구조 예시:**
```
components/
├── ui/              # 기본 UI 컴포넌트
│   ├── Button.tsx
│   ├── Input.tsx
│   └── LoginForm.tsx
├── layout/          # 레이아웃 컴포넌트
│   ├── Header.tsx
│   └── Footer.tsx
└── features/        # 기능별 컴포넌트
    └── auth/
```

---

### 3️⃣ `public/` 디렉토리

정적 파일(이미지, 폰트, 아이콘)을 저장합니다.

#### **사용 방법:**
```tsx
// public/logo.png 파일을 사용할 때
<img src="/logo.png" alt="로고" />
```

**주의사항:**
- `public/` 폴더 안의 파일은 `/` 경로로 직접 접근 가능
- 빌드 시 최적화되지 않으므로 이미지는 Next.js Image 컴포넌트 사용 권장

---

## 🛠️ 설정 파일 설명

### `package.json`
프로젝트의 메타데이터와 의존성을 관리합니다.

```json
{
  "scripts": {
    "dev": "next dev",           // 개발 서버 실행
    "build": "next build",       // 프로덕션 빌드
    "start": "next start",       // 프로덕션 서버 실행
    "lint": "next lint"          // 코드 품질 검사
  }
}
```

### `tsconfig.json`
TypeScript 설정 파일입니다.

**주요 설정:**
- `strict: true` - 엄격한 타입 체크 활성화
- `paths` - 절대 경로 import 설정 (`@/components/*`)

### `tailwind.config.ts`
Tailwind CSS 커스터마이징 설정입니다.

**역할:**
- 테마 색상, 폰트, 간격 등 커스터마이징
- 반응형 breakpoint 설정
- 커스텀 유틸리티 클래스 추가

### `next.config.ts`
Next.js 프레임워크 설정 파일입니다.

**설정 가능한 것들:**
- 이미지 최적화 설정
- 리다이렉트 규칙
- 환경 변수
- 웹팩 커스터마이징

---

## 🚀 라우팅 시스템 이해하기

### App Router의 라우팅 규칙

| 폴더 구조 | URL 경로 | 설명 |
|----------|---------|------|
| `app/page.tsx` | `/` | 홈페이지 |
| `app/login/page.tsx` | `/login` | 로그인 페이지 |
| `app/about/page.tsx` | `/about` | 어바웃 페이지 |
| `app/blog/[id]/page.tsx` | `/blog/123` | 동적 라우팅 |
| `app/dashboard/layout.tsx` | - | 대시보드 레이아웃 |

### 특수 파일들

| 파일 이름 | 용도 | 필수 여부 |
|----------|-----|---------|
| `layout.tsx` | 레이아웃 정의 | 루트는 필수 |
| `page.tsx` | 페이지 컴포넌트 | 필수 |
| `loading.tsx` | 로딩 UI | 선택 |
| `error.tsx` | 에러 UI | 선택 |
| `not-found.tsx` | 404 페이지 | 선택 |

---

## 📝 TypeScript 사용 이유

### 장점:
1. **타입 안정성**: 오류를 코드 작성 시점에 발견
2. **자동완성**: IDE에서 강력한 코드 자동완성 지원
3. **리팩토링**: 안전하게 코드 구조 변경 가능
4. **문서화**: 타입이 곧 문서 역할

### 예시:
```typescript
// JavaScript (타입 없음)
function greet(name) {
  return "Hello, " + name;
}

// TypeScript (타입 있음)
function greet(name: string): string {
  return "Hello, " + name;
}

greet(123); // TypeScript가 에러 표시!
```

---

## 🎨 Tailwind CSS 사용 이유

### 장점:
1. **빠른 개발**: 유틸리티 클래스로 빠르게 스타일링
2. **일관성**: 디자인 시스템 자동 유지
3. **반응형**: 쉬운 반응형 디자인 구현
4. **최적화**: 사용하지 않는 CSS 자동 제거

### 예시:
```tsx
// 전통적인 CSS
<div className="login-container">
  <style jsx>{`
    .login-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      background-color: #f3f4f6;
    }
  `}</style>
</div>

// Tailwind CSS
<div className="flex justify-center items-center min-h-screen bg-gray-100">
</div>
```

---

## 🔄 데이터 흐름

```
사용자 요청 (브라우저)
    ↓
Next.js 서버
    ↓
app/layout.tsx (전역 레이아웃)
    ↓
app/[route]/page.tsx (특정 페이지)
    ↓
components/ (UI 컴포넌트)
    ↓
렌더링된 HTML (브라우저)
```

---

## 📚 다음 학습 단계

1. **기본 라우팅**: 페이지 추가 연습
2. **컴포넌트 작성**: 재사용 가능한 컴포넌트 만들기
3. **스타일링**: Tailwind CSS 마스터하기
4. **데이터 페칭**: API 호출 및 데이터 표시
5. **상태 관리**: useState, useContext 학습
6. **폼 처리**: 폼 유효성 검사 및 제출
7. **인증**: 실제 로그인 로직 구현

---

## ❓ 자주 묻는 질문

### Q1: Pages Router와 App Router의 차이는?
**A:** App Router는 Next.js 13+의 새로운 방식으로, 서버 컴포넌트를 기본으로 사용하고 더 나은 성능과 개발자 경험을 제공합니다.

### Q2: 왜 TypeScript를 사용하나요?
**A:** 타입 안정성으로 버그를 줄이고, 코드 자동완성과 리팩토링이 쉬워집니다.

### Q3: Tailwind CSS를 꼭 써야 하나요?
**A:** 아니요, 일반 CSS, CSS Modules, styled-components 등 다른 방식도 가능합니다. Tailwind는 빠른 개발을 위한 선택지입니다.

---

## 📖 참고 자료

- [Next.js 공식 문서](https://nextjs.org/docs)
- [React 공식 문서](https://react.dev)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Tailwind CSS 문서](https://tailwindcss.com/docs)
