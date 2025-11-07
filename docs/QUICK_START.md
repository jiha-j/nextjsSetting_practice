# 빠른 시작 가이드

## ⚡ 5분 안에 시작하기

### 1️⃣ 프로젝트 실행 (3단계)

```bash
# 1. 패키지 설치
npm install

# 2. 개발 서버 실행
npm run dev

# 3. 브라우저에서 확인
# http://localhost:3000 접속
```

### 2️⃣ 로그인 테스트

1. 브라우저에서 `http://localhost:3000` 접속
2. "로그인 페이지로 이동" 버튼 클릭
3. 테스트 계정으로 로그인:
   - 이메일: `test@example.com`
   - 비밀번호: `password123`

---

## 📂 생성된 주요 파일

### 페이지 파일
```
app/
├── layout.tsx          # 전역 레이아웃 (모든 페이지 공통)
├── page.tsx            # 홈페이지 (/)
├── globals.css         # 전역 CSS 스타일
└── login/
    └── page.tsx        # 로그인 페이지 (/login)
```

### 컴포넌트 파일
```
components/
└── ui/
    └── LoginForm.tsx   # 로그인 폼 컴포넌트
```

### 문서 파일
```
docs/
├── PROJECT_STRUCTURE.md   # 프로젝트 구조 상세 설명
├── BEGINNER_GUIDE.md      # 초보자 학습 가이드
└── QUICK_START.md         # 이 파일
```

---

## 🎯 각 파일의 핵심 역할

### `app/layout.tsx` - 전역 레이아웃
**역할:** 모든 페이지에 공통으로 적용되는 HTML 구조
```tsx
// 핵심 기능:
- <html>, <body> 태그 정의
- 전역 스타일(globals.css) import
- 메타데이터 설정 (제목, 설명)
```

### `app/page.tsx` - 홈페이지
**역할:** 웹사이트의 첫 페이지 (URL: `/`)
```tsx
// 핵심 기능:
- 프로젝트 소개
- 기능 목록 표시
- 로그인 페이지 링크
```

### `app/login/page.tsx` - 로그인 페이지
**역할:** 로그인 페이지 레이아웃 (URL: `/login`)
```tsx
// 핵심 기능:
- LoginForm 컴포넌트 렌더링
- 배경 및 레이아웃 제공
- 페이지 메타데이터 설정
```

### `components/ui/LoginForm.tsx` - 로그인 폼
**역할:** 실제 로그인 UI와 로직
```tsx
// 핵심 기능:
- 이메일/비밀번호 입력 필드
- 폼 유효성 검사
- 에러 메시지 표시
- 로그인 처리 시뮬레이션
```

### `app/globals.css` - 전역 스타일
**역할:** 애플리케이션 전체에 적용되는 CSS
```css
/* 핵심 기능: */
- Tailwind CSS 레이어 import
- CSS 변수 정의 (색상 등)
- 커스텀 유틸리티 클래스
- 접근성 개선 스타일
```

---

## 🔍 코드 탐색 순서 (추천)

초보자가 코드를 이해하기 좋은 순서:

### 1단계: 페이지 구조 이해
1. **`app/layout.tsx`** - 전체 HTML 구조
2. **`app/page.tsx`** - 홈페이지 내용
3. **`app/login/page.tsx`** - 로그인 페이지 레이아웃

### 2단계: 컴포넌트 이해
4. **`components/ui/LoginForm.tsx`** - 로그인 폼 상세

### 3단계: 스타일 이해
5. **`app/globals.css`** - 전역 스타일 설정
6. 각 파일의 `className` 속성 - Tailwind CSS 클래스

---

## 💡 주석 활용하기

모든 파일에 **3가지 레벨의 주석**이 포함되어 있습니다:

### 레벨 1: 파일 설명 (최상단)
```tsx
/**
 * 로그인 폼 컴포넌트 (Login Form Component)
 *
 * 역할:
 * - 사용자 로그인을 위한 UI 컴포넌트입니다
 * - 이메일과 비밀번호 입력을 받습니다
 * ...
 */
```

### 레벨 2: 코드 블록 설명
```tsx
// ============================================
// 상태(State) 관리
// ============================================
```

### 레벨 3: 라인별 상세 설명
```tsx
const [email, setEmail] = useState('')
/**
 * 이메일 상태
 *
 * email: 현재 이메일 값
 * setEmail: 이메일 값을 변경하는 함수
 * 초기값: 빈 문자열 ''
 */
```

---

## 🛠️ 첫 번째 수정 실습

### 실습 1: 홈페이지 텍스트 변경

**파일:** `app/page.tsx`

**변경 전:**
```tsx
<h1 className="...">
  Welcome to <span className="...">Next.js</span>
</h1>
```

**변경 후:**
```tsx
<h1 className="...">
  안녕하세요 <span className="...">Next.js</span>
</h1>
```

**확인:** 브라우저가 자동으로 새로고침되어 변경사항 반영!

### 실습 2: 배경색 변경

**파일:** `app/page.tsx`

**변경 전:**
```tsx
className="... bg-gradient-to-br from-blue-50 to-indigo-100"
```

**변경 후:**
```tsx
className="... bg-gradient-to-br from-green-50 to-teal-100"
```

**확인:** 배경색이 파란색에서 초록색으로 변경!

### 실습 3: 버튼 색상 변경

**파일:** `components/ui/LoginForm.tsx`

**변경 전:**
```tsx
className="... bg-indigo-600 hover:bg-indigo-700"
```

**변경 후:**
```tsx
className="... bg-purple-600 hover:bg-purple-700"
```

**확인:** 로그인 버튼이 보라색으로 변경!

---

## 📚 다음 단계

코드를 이해했다면 다음 문서를 읽어보세요:

### 1. 프로젝트 구조 상세 설명
**파일:** `docs/PROJECT_STRUCTURE.md`

**내용:**
- Next.js App Router 개념
- 파일 시스템 라우팅
- 컴포넌트 구조
- 설정 파일 설명

### 2. 초보자 학습 가이드
**파일:** `docs/BEGINNER_GUIDE.md`

**내용:**
- 단계별 학습 로드맵
- 실습 예제 (새 페이지 추가 등)
- 자주 발생하는 문제 해결
- 추천 학습 자료

---

## 🎯 학습 목표 체크리스트

완료한 것에 체크해보세요:

### 기본 이해
- [ ] 개발 서버를 실행할 수 있다
- [ ] 브라우저에서 프로젝트를 확인할 수 있다
- [ ] 파일을 수정하면 자동으로 새로고침된다
- [ ] 주석을 읽으며 코드를 이해할 수 있다

### 파일 구조 이해
- [ ] `app/` 폴더의 역할을 안다
- [ ] `components/` 폴더의 역할을 안다
- [ ] `layout.tsx`와 `page.tsx`의 차이를 안다
- [ ] URL과 파일 경로의 관계를 이해한다

### 코드 수정
- [ ] 텍스트를 변경할 수 있다
- [ ] 색상을 변경할 수 있다
- [ ] Tailwind CSS 클래스를 이해한다
- [ ] TypeScript 타입을 읽을 수 있다

### 다음 단계 준비
- [ ] 새로운 페이지를 추가할 준비가 되었다
- [ ] 컴포넌트를 만들 준비가 되었다
- [ ] 더 많은 기능을 배우고 싶다

---

## ❓ 자주 묻는 질문

### Q: 코드를 수정했는데 반영이 안 돼요
**A:**
1. 파일을 저장했는지 확인 (Ctrl + S)
2. 브라우저 새로고침 (F5)
3. 개발 서버 재시작 (터미널에서 Ctrl + C 후 `npm run dev`)

### Q: 에러가 발생했어요
**A:**
1. 터미널의 에러 메시지를 읽어보세요
2. 파일 이름과 줄 번호를 확인하세요
3. 최근에 수정한 부분을 되돌려보세요
4. `docs/BEGINNER_GUIDE.md`의 "문제 해결" 섹션을 참고하세요

### Q: 어디서부터 시작해야 하나요?
**A:**
1. 먼저 이 파일(QUICK_START.md) 완독
2. 각 파일을 순서대로 열어서 주석 읽기
3. 간단한 수정 실습 (텍스트, 색상 변경)
4. `docs/BEGINNER_GUIDE.md`로 심화 학습

### Q: 더 배우고 싶어요
**A:**
- `docs/BEGINNER_GUIDE.md` - 단계별 학습 가이드
- `docs/PROJECT_STRUCTURE.md` - 구조 상세 설명
- Next.js 공식 문서: https://nextjs.org/docs

---

## 🎉 축하합니다!

이제 Next.js 프로젝트를 실행하고 코드를 이해할 준비가 되었습니다!

**다음 단계:**
1. 각 파일을 열어서 주석을 읽으며 코드 이해하기
2. 간단한 수정을 통해 변화 확인하기
3. `docs/BEGINNER_GUIDE.md`에서 실습 예제 따라하기

**행운을 빕니다!** 🚀
