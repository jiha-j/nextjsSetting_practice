# Next.js 초보자 가이드

## 🎯 학습 목표

이 가이드를 완료하면 다음을 할 수 있게 됩니다:
- ✅ Next.js 프로젝트 실행 및 개발
- ✅ 새로운 페이지 추가
- ✅ 컴포넌트 생성 및 재사용
- ✅ Tailwind CSS로 스타일링
- ✅ 기본적인 폼 처리
- ✅ 페이지 간 이동 구현

---

## 📚 시작하기 전에

### 필수 설치 프로그램

1. **Node.js** (v18 이상)
   - [다운로드 링크](https://nodejs.org/)
   - 설치 확인: `node --version`

2. **코드 에디터**
   - [Visual Studio Code](https://code.visualstudio.com/) 추천
   - 추천 확장 프로그램:
     - ESLint
     - Prettier
     - Tailwind CSS IntelliSense
     - ES7+ React/Redux/React-Native snippets

3. **터미널 (명령 프롬프트)**
   - Windows: PowerShell 또는 CMD
   - Mac/Linux: 기본 Terminal

---

## 🚀 프로젝트 실행하기

### 1단계: 패키지 설치

```bash
# 프로젝트 폴더로 이동
cd C:\workspace\claude\nextjs_page_Setting_ex_1

# 필요한 패키지 설치
npm install
```

**설명:**
- `npm install`: package.json에 명시된 모든 의존성 패키지를 설치합니다
- 처음 한 번만 실행하면 됩니다
- `node_modules` 폴더가 생성됩니다

### 2단계: 개발 서버 실행

```bash
npm run dev
```

**결과:**
- 터미널에 다음과 같은 메시지가 표시됩니다:
```
  ▲ Next.js 15.0.0
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

### 3단계: 브라우저에서 확인

1. 웹 브라우저를 엽니다
2. 주소창에 `http://localhost:3000` 입력
3. 홈페이지가 표시됩니다!

**개발 서버 특징:**
- 코드 수정 시 자동으로 새로고침 (Hot Reload)
- 에러가 발생하면 브라우저에 표시
- 종료: 터미널에서 `Ctrl + C`

---

## 📂 프로젝트 파일 구조 이해하기

```
nextjs_page_Setting_ex_1/
├── app/                    # 📌 주로 여기서 작업합니다
│   ├── layout.tsx         # 전체 레이아웃 (모든 페이지 공통)
│   ├── page.tsx           # 홈페이지 (/)
│   ├── globals.css        # 전역 스타일
│   └── login/
│       └── page.tsx       # 로그인 페이지 (/login)
│
├── components/             # 📌 재사용 가능한 컴포넌트
│   └── ui/
│       └── LoginForm.tsx  # 로그인 폼 컴포넌트
│
├── public/                 # 정적 파일 (이미지, 아이콘 등)
├── docs/                   # 문서
├── node_modules/           # 설치된 패키지 (수정하지 마세요)
├── package.json            # 프로젝트 정보 및 의존성
└── tsconfig.json           # TypeScript 설정
```

---

## 🎓 단계별 학습 가이드

### 레벨 1: 기본 이해하기 (현재 위치)

#### ✅ 완료한 것들
- [x] Next.js 프로젝트 구조 이해
- [x] 개발 서버 실행
- [x] 홈페이지 및 로그인 페이지 확인

#### 🔍 코드 탐색하기

**1. 홈페이지 살펴보기**

`app/page.tsx` 파일을 열어보세요:
```tsx
export default function Home() {
  return (
    <main className="...">
      {/* 여기가 홈페이지 내용입니다 */}
    </main>
  )
}
```

**실습:**
1. "Welcome to" 텍스트를 "안녕하세요"로 변경
2. 파일 저장 (Ctrl + S)
3. 브라우저가 자동으로 새로고침되는지 확인

**2. 스타일 변경해보기**

Tailwind CSS 클래스를 수정해보세요:
```tsx
// 배경색 변경
className="bg-gradient-to-br from-blue-50 to-indigo-100"
// 다른 색으로 변경해보세요:
className="bg-gradient-to-br from-green-50 to-teal-100"
```

**자주 사용하는 Tailwind 클래스:**
- `text-{color}-{shade}`: 텍스트 색상 (예: text-blue-600)
- `bg-{color}-{shade}`: 배경색 (예: bg-red-500)
- `p-{size}`: padding (예: p-4)
- `m-{size}`: margin (예: m-2)
- `text-{size}`: 텍스트 크기 (예: text-xl)
- `font-{weight}`: 글씨 굵기 (예: font-bold)

---

### 레벨 2: 새로운 페이지 추가하기

#### 목표: "About" 페이지 만들기

**1단계: 폴더 및 파일 생성**

```bash
# app 폴더 안에 about 폴더 생성
mkdir app/about

# about 폴더 안에 page.tsx 파일 생성
# (에디터에서 직접 생성하거나 아래 명령 사용)
```

**2단계: About 페이지 코드 작성**

`app/about/page.tsx` 파일을 생성하고 다음 코드를 입력:

```tsx
export const metadata = {
  title: 'About - Next.js 예제',
  description: 'Next.js 프로젝트에 대한 소개',
}

export default function AboutPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-2xl bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          About Us
        </h1>
        <p className="text-gray-600 leading-relaxed">
          이것은 Next.js로 만든 예제 프로젝트입니다.
          여기서 다양한 것들을 배울 수 있습니다!
        </p>
      </div>
    </main>
  )
}
```

**3단계: 확인하기**

브라우저에서 `http://localhost:3000/about` 접속

**축하합니다! 첫 페이지를 만들었습니다! 🎉**

---

### 레벨 3: 컴포넌트 만들기

#### 목표: 재사용 가능한 버튼 컴포넌트 만들기

**1단계: 컴포넌트 파일 생성**

`components/ui/Button.tsx` 파일 생성:

```tsx
/**
 * 재사용 가능한 버튼 컴포넌트
 */

interface ButtonProps {
  children: React.ReactNode  // 버튼 안의 내용
  onClick?: () => void       // 클릭 이벤트 (선택 사항)
  variant?: 'primary' | 'secondary'  // 버튼 스타일 종류
}

export default function Button({
  children,
  onClick,
  variant = 'primary'
}: ButtonProps) {
  // variant에 따라 다른 스타일 적용
  const baseStyle = "px-6 py-3 rounded-lg font-semibold transition-all"
  const variantStyle = variant === 'primary'
    ? "bg-indigo-600 hover:bg-indigo-700 text-white"
    : "bg-gray-200 hover:bg-gray-300 text-gray-800"

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variantStyle}`}
    >
      {children}
    </button>
  )
}
```

**2단계: 컴포넌트 사용하기**

`app/page.tsx`에서 버튼을 사용:

```tsx
import Button from '@/components/ui/Button'

export default function Home() {
  return (
    <main className="...">
      {/* 기존 코드 */}

      <Button variant="primary">
        Primary 버튼
      </Button>

      <Button variant="secondary">
        Secondary 버튼
      </Button>
    </main>
  )
}
```

**핵심 개념:**
- **Props**: 컴포넌트에 전달하는 데이터
- **재사용성**: 한 번 만들고 여러 곳에서 사용
- **인터페이스**: TypeScript로 props 타입 정의

---

### 레벨 4: 페이지 간 이동 (네비게이션)

#### 목표: 메뉴 바 만들기

**1단계: Navbar 컴포넌트 생성**

`components/layout/Navbar.tsx` 파일 생성:

```tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Navbar() {
  const pathname = usePathname() // 현재 경로 가져오기

  const links = [
    { href: '/', label: '홈' },
    { href: '/about', label: 'About' },
    { href: '/login', label: '로그인' },
  ]

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center space-x-6">
          <div className="text-xl font-bold text-indigo-600">
            My App
          </div>

          <div className="flex space-x-4">
            {links.map((link) => {
              const isActive = pathname === link.href

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-indigo-100 text-indigo-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}
```

**2단계: 레이아웃에 추가하기**

`app/layout.tsx` 수정:

```tsx
import Navbar from '@/components/layout/Navbar'
import './globals.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <Navbar />  {/* 네비게이션 바 추가 */}
        {children}
      </body>
    </html>
  )
}
```

**결과:**
- 모든 페이지 상단에 메뉴가 표시됩니다
- 현재 페이지가 하이라이트됩니다
- 클릭하면 페이지 이동 (새로고침 없이!)

---

### 레벨 5: 상태 관리 (useState)

#### 목표: 카운터 만들기

**실습: 간단한 카운터 앱**

`app/counter/page.tsx` 파일 생성:

```tsx
'use client'

import { useState } from 'react'

export default function CounterPage() {
  const [count, setCount] = useState(0)

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Counter App
        </h1>

        <div className="text-6xl font-bold text-center mb-6 text-indigo-600">
          {count}
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => setCount(count - 1)}
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg"
          >
            -1
          </button>

          <button
            onClick={() => setCount(0)}
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
          >
            Reset
          </button>

          <button
            onClick={() => setCount(count + 1)}
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg"
          >
            +1
          </button>
        </div>
      </div>
    </main>
  )
}
```

**핵심 개념:**
- `useState`: 컴포넌트의 상태를 관리
- `count`: 현재 상태 값
- `setCount`: 상태를 변경하는 함수
- 상태가 변경되면 컴포넌트가 자동으로 다시 렌더링

---

## 🔧 자주 발생하는 문제 해결

### 1. "Module not found" 에러

**원인:** 패키지가 설치되지 않았거나 경로가 잘못됨

**해결:**
```bash
npm install
```

### 2. 포트 3000이 이미 사용 중

**해결:**
```bash
# 다른 포트 사용
npm run dev -- -p 3001
```

### 3. 변경사항이 반영되지 않음

**해결:**
1. 파일을 저장했는지 확인 (Ctrl + S)
2. 브라우저 강력 새로고침 (Ctrl + Shift + R)
3. 개발 서버 재시작 (터미널에서 Ctrl + C 후 `npm run dev`)

### 4. TypeScript 에러

**원인:** 타입이 맞지 않음

**해결:** 에러 메시지를 읽고 타입을 수정하거나, 처음에는 `// @ts-ignore` 주석으로 임시 우회

---

## 📖 유용한 참고 자료

### 공식 문서
- [Next.js 공식 문서](https://nextjs.org/docs) - 가장 신뢰할 수 있는 자료
- [React 공식 문서](https://react.dev) - React 기초 학습
- [Tailwind CSS 문서](https://tailwindcss.com/docs) - 스타일링 참고
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/) - 타입스크립트 학습

### 학습 사이트
- [Next.js 튜토리얼](https://nextjs.org/learn) - 단계별 공식 튜토리얼
- [React 베타 문서](https://react.dev/learn) - 최신 React 학습
- [Tailwind 플레이그라운드](https://play.tailwindcss.com/) - 스타일 실험

### 커뮤니티
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js) - Q&A
- [Next.js GitHub Discussions](https://github.com/vercel/next.js/discussions) - 공식 토론
- [Reddit r/nextjs](https://www.reddit.com/r/nextjs/) - 커뮤니티

---

## 🎯 다음 단계 학습 로드맵

### 1주차: 기초 다지기 ✅
- [x] Next.js 프로젝트 구조 이해
- [x] 페이지 추가 및 라우팅
- [x] 컴포넌트 생성
- [x] Tailwind CSS 스타일링

### 2주차: 중급 기능
- [ ] 동적 라우팅 (`[id]` 사용)
- [ ] 데이터 페칭 (fetch API)
- [ ] 환경 변수 사용
- [ ] 이미지 최적화 (next/image)

### 3주차: 실전 기능
- [ ] 폼 유효성 검사 (react-hook-form)
- [ ] API Routes 만들기
- [ ] 상태 관리 (Context API)
- [ ] 로컬 스토리지 사용

### 4주차: 배포 및 최적화
- [ ] Vercel에 배포
- [ ] SEO 최적화
- [ ] 성능 측정 및 개선
- [ ] 실제 백엔드 API 연동

---

## 💡 코딩 팁

### 1. 코드 작성 습관
- **저장 자주 하기**: Ctrl + S를 습관화
- **작은 단위로 테스트**: 한 번에 많이 변경하지 말고 조금씩
- **에러 메시지 읽기**: 에러는 친구입니다. 무엇이 문제인지 알려줍니다
- **주석 달기**: 나중에 다시 봤을 때를 위해

### 2. 디버깅 방법
```tsx
// 1. console.log로 값 확인
console.log('현재 상태:', count)

// 2. 브라우저 개발자 도구 사용
// F12 키를 눌러서 Console 탭 확인

// 3. 조건부 렌더링으로 디버그
{JSON.stringify(상태변수, null, 2)}
```

### 3. 좋은 코드 작성
- **의미 있는 이름**: `x`, `data` 대신 `userName`, `productList`
- **함수는 하나의 일**: 하나의 함수는 하나의 일만
- **재사용 가능하게**: 비슷한 코드가 반복되면 컴포넌트로 분리
- **타입 정의**: TypeScript의 장점을 활용

---

## 🚀 실전 프로젝트 아이디어

### 초급
1. **할 일 목록 (Todo List)**
   - 항목 추가/삭제
   - 완료 체크
   - localStorage 저장

2. **간단한 블로그**
   - 글 목록 표시
   - 상세 페이지
   - 마크다운 지원

3. **날씨 앱**
   - 외부 API 사용
   - 위치 기반 날씨
   - 아이콘 표시

### 중급
1. **쇼핑몰**
   - 상품 목록/상세
   - 장바구니
   - 결제 페이지

2. **소셜 미디어 클론**
   - 게시글 작성
   - 좋아요/댓글
   - 프로필 페이지

3. **대시보드**
   - 차트 표시
   - 데이터 필터링
   - 실시간 업데이트

---

## ❓ FAQ (자주 묻는 질문)

### Q1: Next.js와 React의 차이는?
**A:** React는 UI 라이브러리이고, Next.js는 React를 기반으로 한 풀스택 프레임워크입니다. Next.js는 라우팅, 서버 사이드 렌더링, API 등 추가 기능을 제공합니다.

### Q2: TypeScript를 꼭 사용해야 하나요?
**A:** 필수는 아니지만 강력히 권장합니다. 타입 안정성으로 버그를 줄이고, 코드 자동완성이 훨씬 좋아집니다.

### Q3: Tailwind CSS 대신 다른 방법을 사용할 수 있나요?
**A:** 네, 일반 CSS, CSS Modules, styled-components, emotion 등 다양한 방법이 있습니다.

### Q4: 'use client'는 언제 사용하나요?
**A:** React Hook(useState, useEffect 등)이나 브라우저 API를 사용할 때 필요합니다.

### Q5: 프로젝트를 배포하려면?
**A:** Vercel(추천), Netlify, AWS 등에 배포할 수 있습니다. Vercel이 가장 쉽습니다.

---

## 📞 도움이 필요할 때

### 에러가 발생했을 때
1. **에러 메시지 읽기**: 어떤 파일의 몇 번째 줄에서 문제가 발생했는지 확인
2. **구글 검색**: 에러 메시지를 복사해서 검색
3. **공식 문서 확인**: Next.js 문서에서 관련 내용 찾기
4. **커뮤니티 질문**: Stack Overflow나 GitHub Discussions

### 학습 방법
1. **따라 만들기**: 예제 코드를 보고 직접 타이핑
2. **변형하기**: 색상, 텍스트 등을 바꿔보기
3. **새로 만들기**: 배운 것을 조합해서 새로운 것 만들기
4. **반복하기**: 여러 번 만들면서 익숙해지기

---

## 🎓 학습 체크리스트

### 필수 개념
- [ ] JSX 문법 이해
- [ ] 컴포넌트 생성 및 사용
- [ ] Props 전달
- [ ] 상태 관리 (useState)
- [ ] 이벤트 핸들링
- [ ] 조건부 렌더링
- [ ] 리스트 렌더링 (map)
- [ ] 페이지 라우팅

### 권장 개념
- [ ] useEffect Hook
- [ ] 커스텀 Hook
- [ ] Context API
- [ ] 폼 처리
- [ ] API 호출
- [ ] 에러 처리
- [ ] 로딩 상태
- [ ] TypeScript 기초

### 고급 개념
- [ ] 서버 컴포넌트
- [ ] 서버 액션
- [ ] 미들웨어
- [ ] 이미지 최적화
- [ ] 성능 최적화
- [ ] SEO 최적화
- [ ] 테스팅
- [ ] 배포

---

## 🎉 마무리

축하합니다! 이제 Next.js의 기초를 이해했습니다.

**기억하세요:**
- 💪 연습이 가장 중요합니다
- 🐛 에러는 배움의 기회입니다
- 📚 공식 문서가 최고의 선생님입니다
- 🤝 커뮤니티에 적극 참여하세요
- 🚀 작은 프로젝트부터 시작하세요

**행운을 빕니다!** 🌟

---

*이 가이드가 도움이 되었나요? 계속 학습하면서 자신만의 프로젝트를 만들어보세요!*
