/**
 * 홈페이지 (Home Page)
 *
 * URL: /
 *
 * 역할:
 * - 웹사이트의 메인 페이지입니다
 * - 로그인 페이지로 이동하는 링크를 제공합니다
 *
 * 파일명 규칙:
 * - app 폴더 내의 'page.tsx' 파일이 해당 경로의 페이지가 됩니다
 * - app/page.tsx → / (루트 경로)
 * - app/about/page.tsx → /about
 */

import Link from 'next/link'

/**
 * Home 컴포넌트
 *
 * @returns 홈페이지 UI
 *
 * 사용된 Tailwind CSS 클래스 설명:
 * - min-h-screen: 최소 높이를 화면 전체 높이로 설정
 * - flex: Flexbox 레이아웃 사용
 * - flex-col: 세로 방향으로 요소 배치
 * - items-center: 가로 중앙 정렬
 * - justify-center: 세로 중앙 정렬
 * - bg-gradient-to-br: 대각선 그라데이션 배경
 * - p-4: 모든 방향 padding 1rem (16px)
 */
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {/*
        <main>: 페이지의 주요 콘텐츠를 감싸는 시맨틱 HTML 태그
        - SEO에 유리합니다
        - 스크린 리더가 주요 내용을 쉽게 찾을 수 있습니다
      */}

      <div className="text-center space-y-8 max-w-2xl">
        {/*
          space-y-8: 자식 요소들 사이에 세로 간격 2rem (32px)
          max-w-2xl: 최대 너비 42rem (672px)로 제한
        */}

        {/* 제목 섹션 */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-800">
            {/*
              text-5xl: 모바일에서 큰 텍스트 (3rem / 48px)
              md:text-6xl: 중간 화면 이상에서 더 큰 텍스트 (3.75rem / 60px)
              font-bold: 굵은 글씨
              text-gray-800: 진한 회색 텍스트

              반응형 디자인:
              - 기본(모바일): text-5xl
              - md(768px) 이상: text-6xl
            */}
            Welcome to <span className="text-indigo-600">Next.js</span>
            {/*
              <span>: 인라인 텍스트 스타일링을 위한 태그
              text-indigo-600: 인디고 블루 색상
            */}
          </h1>

          <p className="text-xl text-gray-600 leading-relaxed">
            {/*
              text-xl: 큰 텍스트 (1.25rem / 20px)
              leading-relaxed: 줄 간격을 넓게 (1.625)
            */}
            TypeScript와 Tailwind CSS로 만든
            <br />
            {/* <br />: 줄바꿈 태그 */}
            모던 웹 애플리케이션 예제입니다
          </p>
        </div>

        {/* 설명 카드 */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          {/*
            bg-white: 흰색 배경
            rounded-2xl: 둥근 모서리 (1rem / 16px)
            shadow-xl: 큰 그림자 효과
            p-8: 모든 방향 padding 2rem (32px)
          */}

          <div className="space-y-3">
            <h2 className="text-2xl font-semibold text-gray-800">
              {/* font-semibold: 중간 굵기 글씨 */}
              🚀 프로젝트 특징
            </h2>

            <ul className="text-left space-y-2 text-gray-600">
              {/*
                text-left: 텍스트 왼쪽 정렬
                space-y-2: 항목 간 간격 0.5rem (8px)
              */}
              <li className="flex items-center space-x-2">
                {/*
                  flex items-center: Flexbox로 아이콘과 텍스트를 세로 중앙 정렬
                  space-x-2: 가로 간격 0.5rem (8px)
                */}
                <span className="text-green-500">✓</span>
                <span>Next.js 15 App Router 사용</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>TypeScript로 타입 안정성 확보</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>Tailwind CSS로 빠른 스타일링</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>반응형 디자인 적용</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-green-500">✓</span>
                <span>접근성(Accessibility) 고려</span>
              </li>
            </ul>
          </div>

          {/* 로그인 페이지 링크 버튼 */}
          <Link
            href="/login"
            className="inline-block w-full sm:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
          >
            {/*
              Link: Next.js의 내장 링크 컴포넌트
              - 페이지 이동 시 전체 새로고침 없이 빠르게 전환
              - 자동으로 프리페칭(미리 로드)

              스타일 클래스 설명:
              - inline-block: 인라인 블록 요소로 표시
              - w-full sm:w-auto: 모바일에서는 전체 너비, 작은 화면 이상에서는 자동 너비
              - px-8 py-4: 가로 padding 2rem, 세로 padding 1rem
              - bg-indigo-600: 인디고 배경색
              - hover:bg-indigo-700: 마우스 오버 시 더 진한 인디고
              - rounded-lg: 둥근 모서리 (0.5rem / 8px)
              - shadow-lg: 큰 그림자
              - hover:shadow-xl: 마우스 오버 시 더 큰 그림자
              - transition-all: 모든 속성 변화에 애니메이션 적용
              - duration-200: 애니메이션 지속 시간 200ms
              - transform hover:scale-105: 마우스 오버 시 1.05배 확대
            */}
            로그인 페이지로 이동 →
          </Link>
        </div>

        {/* 추가 정보 */}
        <p className="text-sm text-gray-500">
          {/* text-sm: 작은 텍스트 (0.875rem / 14px) */}
          💡 이 프로젝트는 Next.js 초보자를 위한 학습 예제입니다
        </p>
      </div>
    </main>
  )
}
