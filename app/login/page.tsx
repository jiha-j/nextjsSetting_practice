/**
 * 로그인 페이지 (Login Page)
 *
 * URL: /login
 *
 * 역할:
 * - 사용자 로그인을 위한 페이지입니다
 * - LoginForm 컴포넌트를 렌더링합니다
 * - 페이지 레이아웃과 배경을 제공합니다
 *
 * 파일 위치: app/login/page.tsx
 *
 * URL 매핑 규칙:
 * - app/login/page.tsx → /login 경로
 * - app/about/page.tsx → /about 경로
 * - app/products/[id]/page.tsx → /products/123 경로 (동적)
 *
 * 왜 page.tsx인가요?
 * - Next.js App Router의 특수 파일 이름입니다
 * - 폴더 이름이 URL 경로가 되고, page.tsx가 그 경로의 페이지가 됩니다
 * - layout.tsx와 함께 라우팅 시스템의 핵심입니다
 */

import LoginForm from '@/components/ui/LoginForm'
/**
 * LoginForm 컴포넌트 import
 *
 * '@/' 경로:
 * - '@'는 프로젝트 루트 디렉토리를 의미합니다
 * - tsconfig.json에서 설정된 경로 별칭(path alias)입니다
 * - '@/components/...'는 'C:\...\components\...'와 같습니다
 *
 * 장점:
 * - 상대 경로 대신 절대 경로 사용: ../../components 대신 @/components
 * - 파일 이동 시 import 경로 수정 불필요
 * - 코드 가독성 향상
 *
 * 상대 경로 예시 (사용하지 않음):
 * import LoginForm from '../../components/ui/LoginForm'
 */

/**
 * 메타데이터 설정
 *
 * 용도:
 * - 브라우저 탭 제목
 * - 검색 엔진 최적화(SEO)
 * - 소셜 미디어 공유 시 표시되는 정보
 *
 * 특징:
 * - 서버 컴포넌트에서만 사용 가능
 * - 클라이언트 컴포넌트('use client')에서는 사용 불가
 * - Next.js가 자동으로 <head> 태그에 추가
 */
export const metadata = {
  title: '로그인 - Next.js 예제',
  /**
   * 브라우저 탭에 표시되는 제목
   * 예: "로그인 - Next.js 예제 | My Website"
   */

  description: '로그인 페이지입니다. 계정에 로그인하세요.',
  /**
   * 페이지 설명
   * - 검색 엔진 결과에 표시됩니다
   * - 소셜 미디어 공유 시 미리보기에 표시됩니다
   */
}

/**
 * LoginPage 컴포넌트
 *
 * @returns 로그인 페이지 UI
 *
 * 특징:
 * - 기본적으로 서버 컴포넌트입니다 ('use client' 없음)
 * - 정적 콘텐츠만 렌더링합니다
 * - LoginForm이 클라이언트 컴포넌트로 상호작용을 처리합니다
 *
 * 서버 컴포넌트 장점:
 * - 빠른 초기 로딩: 서버에서 HTML 생성
 * - SEO 친화적: 검색 엔진이 콘텐츠를 쉽게 크롤링
 * - 작은 JavaScript 번들: 클라이언트로 전송되는 코드 감소
 */
export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      {/*
        <main>: 시맨틱 HTML 태그
        - 페이지의 주요 콘텐츠를 나타냅니다
        - SEO와 접근성에 유리합니다
        - 스크린 리더가 메인 콘텐츠를 쉽게 찾을 수 있습니다

        Tailwind CSS 클래스 설명:

        레이아웃:
        - min-h-screen: 최소 높이를 화면 전체 높이(100vh)로 설정
          → 콘텐츠가 적어도 화면을 가득 채웁니다
        - flex: Flexbox 레이아웃 사용
          → 자식 요소를 유연하게 배치할 수 있습니다
        - items-center: Flexbox 세로 중앙 정렬
          → 자식 요소가 세로 방향으로 가운데 정렬됩니다
        - justify-center: Flexbox 가로 중앙 정렬
          → 자식 요소가 가로 방향으로 가운데 정렬됩니다

        배경:
        - bg-gradient-to-br: 대각선 그라데이션 (왼쪽 위 → 오른쪽 아래)
          → br = bottom-right
          → 다른 방향: to-r(오른쪽), to-b(아래), to-tr(오른쪽 위) 등
        - from-blue-50: 그라데이션 시작 색상 (연한 파란색)
        - via-indigo-50: 그라데이션 중간 색상 (연한 인디고)
        - to-purple-50: 그라데이션 끝 색상 (연한 보라색)

        Tailwind 색상 번호 체계:
        - 50: 가장 연한 색상
        - 100, 200, ..., 900: 점점 진해짐
        - 500: 기본 색상
        - 600~900: 진한 색상

        간격:
        - p-4: 모든 방향 padding 1rem (16px)
          → 화면 가장자리와 콘텐츠 사이에 여백을 줍니다
          → 모바일에서 콘텐츠가 화면 끝에 붙지 않도록 합니다

        왜 이런 레이아웃을 사용하나요?
        - 중앙 정렬: 로그인 폼이 화면 정중앙에 위치
        - 전체 화면: 브랜드 이미지와 집중도 향상
        - 그라데이션: 시각적으로 매력적이고 모던한 느낌
        - 반응형: 모든 화면 크기에서 자동으로 중앙 정렬
      */}

      <LoginForm />
      {/*
        LoginForm 컴포넌트 렌더링

        컴포넌트 구조:
        - LoginPage (서버 컴포넌트) ← 현재 파일
          └─ LoginForm (클라이언트 컴포넌트) ← 상호작용 처리

        역할 분담:
        - LoginPage: 페이지 레이아웃, 배경, 메타데이터
        - LoginForm: 폼 상태 관리, 이벤트 처리, 유효성 검사

        왜 분리했나요?
        1. 관심사의 분리 (Separation of Concerns):
           - 페이지 로직과 폼 로직을 분리
           - 각 컴포넌트가 하나의 역할에 집중

        2. 성능 최적화:
           - 서버 컴포넌트는 서버에서 렌더링
           - 클라이언트 컴포넌트만 브라우저로 전송
           - JavaScript 번들 크기 최소화

        3. 재사용성:
           - LoginForm을 다른 페이지에서도 사용 가능
           - 예: 모달 로그인, 임베디드 로그인 등

        4. 테스트 용이성:
           - LoginForm을 독립적으로 테스트 가능
           - 페이지 컨텍스트 없이 컴포넌트만 테스트

        5. 유지보수성:
           - 로그인 로직 변경 시 LoginForm만 수정
           - 페이지 레이아웃 변경 시 LoginPage만 수정
      */}
    </main>
  )
}

/**
 * ============================================
 * Next.js 파일 시스템 라우팅 정리
 * ============================================
 *
 * 폴더 구조 → URL 매핑:
 *
 * app/
 * ├── page.tsx              → /              (홈페이지)
 * ├── about/
 * │   └── page.tsx          → /about         (어바웃 페이지)
 * ├── login/
 * │   └── page.tsx          → /login         (로그인 페이지) ← 현재 파일
 * ├── products/
 * │   ├── page.tsx          → /products      (제품 목록)
 * │   └── [id]/
 * │       └── page.tsx      → /products/123  (동적 라우팅)
 * └── dashboard/
 *     ├── layout.tsx        → 대시보드 레이아웃
 *     ├── page.tsx          → /dashboard     (대시보드 홈)
 *     └── settings/
 *         └── page.tsx      → /dashboard/settings
 *
 * ============================================
 * 특수 파일 이름
 * ============================================
 *
 * page.tsx      - 라우트의 UI (필수)
 * layout.tsx    - 공유 레이아웃
 * loading.tsx   - 로딩 UI
 * error.tsx     - 에러 UI
 * not-found.tsx - 404 페이지
 * template.tsx  - 재렌더링되는 레이아웃
 *
 * ============================================
 * 컴포넌트 타입 선택 가이드
 * ============================================
 *
 * 서버 컴포넌트 (기본값):
 * ✅ 정적 콘텐츠 렌더링
 * ✅ 데이터 페칭 (fetch)
 * ✅ 백엔드 리소스 접근
 * ✅ SEO 최적화
 * ❌ 상태 관리 불가 (useState)
 * ❌ 이벤트 핸들러 불가 (onClick)
 * ❌ 브라우저 API 불가
 *
 * 클라이언트 컴포넌트 ('use client'):
 * ✅ 상호작용 (이벤트 핸들러)
 * ✅ 상태 관리 (useState, useContext)
 * ✅ 브라우저 API (localStorage)
 * ✅ React Hook 사용
 * ❌ 서버 전용 API 사용 불가
 * ❌ 직접 데이터베이스 접근 불가
 *
 * ============================================
 * 베스트 프랙티스
 * ============================================
 *
 * 1. 기본적으로 서버 컴포넌트 사용
 * 2. 상호작용이 필요한 부분만 클라이언트 컴포넌트로
 * 3. 클라이언트 컴포넌트를 트리 끝부분에 배치
 * 4. props drilling 대신 composition 사용
 * 5. 서버 컴포넌트에서 데이터 페칭
 *
 * ============================================
 * 이 페이지의 구조
 * ============================================
 *
 * LoginPage (서버 컴포넌트):
 * - 페이지 레이아웃
 * - 메타데이터
 * - 정적 배경
 *
 * LoginForm (클라이언트 컴포넌트):
 * - 폼 상태 관리
 * - 사용자 입력 처리
 * - 유효성 검사
 * - API 호출 시뮬레이션
 */
