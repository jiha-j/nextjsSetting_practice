/**
 * 루트 레이아웃 (Root Layout)
 *
 * 역할:
 * - 모든 페이지에 공통으로 적용되는 최상위 레이아웃입니다
 * - HTML의 <html>, <body> 태그를 포함합니다
 * - 전역 스타일(globals.css)을 import합니다
 * - 메타데이터(제목, 설명 등)를 설정합니다
 *
 * 특징:
 * - 페이지 전환 시에도 레이아웃은 유지되어 재렌더링되지 않습니다
 * - 모든 자식 페이지가 이 레이아웃 안에 렌더링됩니다
 */

import type { Metadata } from 'next'
import './globals.css'

/**
 * 메타데이터 설정
 *
 * 용도:
 * - 브라우저 탭에 표시되는 제목
 * - 검색 엔진 최적화(SEO)를 위한 설명
 * - 소셜 미디어 공유 시 표시되는 정보
 */
export const metadata: Metadata = {
  title: 'Next.js 로그인 예제',
  description: 'Next.js와 TypeScript로 만든 로그인 페이지 예제입니다',
}

/**
 * RootLayout 컴포넌트
 *
 * @param children - 현재 페이지의 내용 (자식 컴포넌트)
 * @returns 전체 HTML 구조
 *
 * 구조:
 * <html>
 *   <body>
 *     {children} ← 여기에 각 페이지의 내용이 들어갑니다
 *   </body>
 * </html>
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      {/*
        lang="ko": 한국어 문서임을 명시
        - 스크린 리더가 올바른 언어로 읽을 수 있습니다
        - 검색 엔진이 언어를 인식합니다
      */}
      <body className="antialiased">
        {/*
          antialiased: Tailwind CSS 클래스
          - 텍스트를 부드럽게 렌더링합니다
          - 가독성을 높입니다
        */}
        {children}
        {/*
          children: 각 페이지의 실제 내용
          - app/page.tsx의 내용이 홈페이지에서 표시됩니다
          - app/login/page.tsx의 내용이 로그인 페이지에서 표시됩니다
        */}
      </body>
    </html>
  )
}
