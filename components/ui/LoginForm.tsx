/**
 * 로그인 폼 컴포넌트 (Login Form Component)
 *
 * 역할:
 * - 사용자 로그인을 위한 UI 컴포넌트입니다
 * - 이메일과 비밀번호 입력을 받습니다
 * - 폼 유효성 검사를 처리합니다
 * - 접근성(Accessibility)을 고려한 설계입니다
 *
 * 위치: components/ui/LoginForm.tsx
 * 사용처: app/login/page.tsx
 *
 * 왜 별도 컴포넌트로 분리했나요?
 * - 재사용성: 다른 페이지에서도 사용 가능
 * - 유지보수: 로그인 로직을 한 곳에서 관리
 * - 테스트: 독립적으로 테스트 가능
 * - 코드 정리: 페이지 코드가 간결해짐
 */

'use client' // 클라이언트 컴포넌트 선언

/**
 * 'use client' 지시어
 *
 * 역할:
 * - 이 컴포넌트를 클라이언트 측에서 실행하도록 지정합니다
 *
 * 왜 필요한가요?
 * - useState, useEffect 같은 React Hook을 사용하려면 필수입니다
 * - 이벤트 핸들러(onClick, onChange 등)를 사용하려면 필수입니다
 * - 브라우저 API(localStorage, window 등)를 사용하려면 필수입니다
 *
 * Next.js 기본:
 * - app 폴더의 컴포넌트는 기본적으로 서버 컴포넌트입니다
 * - 'use client'를 명시해야 클라이언트 컴포넌트가 됩니다
 */

import { useState, FormEvent } from 'react'
/**
 * React Hook import
 *
 * useState: 컴포넌트의 상태(state)를 관리하는 Hook
 * FormEvent: 폼 이벤트의 타입 (TypeScript 타입)
 */

import { useRouter } from 'next/navigation'
/**
 * Next.js 라우터 Hook
 *
 * 역할: 프로그래밍 방식으로 페이지 이동을 처리합니다
 * 사용 예: router.push('/dashboard') - 대시보드 페이지로 이동
 *
 * 주의:
 * - app 폴더에서는 'next/navigation'에서 import합니다
 * - pages 폴더에서는 'next/router'에서 import합니다 (레거시)
 */

/**
 * LoginForm 컴포넌트
 *
 * @returns 로그인 폼 UI
 */
export default function LoginForm() {
  // ============================================
  // 상태(State) 관리
  // ============================================

  /**
   * 이메일 상태
   *
   * email: 현재 이메일 값
   * setEmail: 이메일 값을 변경하는 함수
   *
   * 초기값: 빈 문자열 ''
   */
  const [email, setEmail] = useState('')

  /**
   * 비밀번호 상태
   *
   * password: 현재 비밀번호 값
   * setPassword: 비밀번호 값을 변경하는 함수
   */
  const [password, setPassword] = useState('')

  /**
   * 로딩 상태
   *
   * isLoading: 현재 로그인 처리 중인지 여부
   * - true: 로그인 처리 중 (버튼 비활성화)
   * - false: 대기 상태 (버튼 활성화)
   */
  const [isLoading, setIsLoading] = useState(false)

  /**
   * 에러 메시지 상태
   *
   * error: 에러 메시지 문자열
   * - 빈 문자열(''): 에러 없음
   * - 문자열 있음: 에러 메시지 표시
   */
  const [error, setError] = useState('')

  /**
   * Next.js 라우터
   *
   * 페이지 이동을 위해 사용합니다
   */
  const router = useRouter()

  // ============================================
  // 폼 제출 핸들러
  // ============================================

  /**
   * 로그인 폼 제출 처리 함수
   *
   * @param e - 폼 제출 이벤트
   *
   * 동작 순서:
   * 1. 기본 폼 제출 동작 방지
   * 2. 입력값 유효성 검사
   * 3. 로그인 처리 시뮬레이션
   * 4. 성공/실패 처리
   */
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    // 1. 기본 폼 제출 동작 방지
    e.preventDefault()
    /**
     * preventDefault()
     *
     * 역할: 폼 제출 시 페이지 새로고침을 막습니다
     *
     * 왜 필요한가요?
     * - 기본적으로 폼 제출 시 페이지가 새로고침됩니다
     * - 우리는 JavaScript로 제출을 처리하고 싶습니다
     * - SPA(Single Page Application) 방식으로 동작하기 위함입니다
     */

    // 2. 에러 메시지 초기화
    setError('')

    // 3. 입력값 유효성 검사
    if (!email || !password) {
      setError('이메일과 비밀번호를 모두 입력해주세요')
      return
      /**
       * 유효성 검사
       *
       * - !email: email이 비어있으면 true
       * - !password: password가 비어있으면 true
       * - return: 함수 실행을 중단하고 빠져나갑니다
       */
    }

    // 4. 이메일 형식 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    /**
     * 정규 표현식(Regular Expression)
     *
     * 이메일 형식 검사:
     * - ^[^\s@]+: 공백과 @가 아닌 문자 1개 이상으로 시작
     * - @: @ 문자 필수
     * - [^\s@]+: 공백과 @가 아닌 문자 1개 이상
     * - \.: . 문자 필수
     * - [^\s@]+$: 공백과 @가 아닌 문자 1개 이상으로 끝
     *
     * 유효한 예: user@example.com
     * 유효하지 않은 예: user@, @example.com, user.example.com
     */

    if (!emailRegex.test(email)) {
      setError('올바른 이메일 형식이 아닙니다')
      return
    }

    // 5. 로딩 상태 시작
    setIsLoading(true)

    // 6. 로그인 처리 시뮬레이션
    /**
     * setTimeout을 사용한 비동기 처리 시뮬레이션
     *
     * 실제 프로젝트에서는:
     * - API 호출: fetch('/api/login', { method: 'POST', ... })
     * - 서버 인증: 백엔드에서 사용자 확인
     * - 토큰 저장: JWT 토큰을 localStorage에 저장
     * - 세션 관리: 쿠키나 세션 스토리지 사용
     *
     * 여기서는 학습 목적으로 간단히 시뮬레이션합니다
     */
    setTimeout(() => {
      // 7. 간단한 인증 로직 (실제로는 서버에서 처리)
      if (email === 'test@example.com' && password === 'password123') {
        /**
         * 로그인 성공 시나리오
         *
         * 테스트 계정:
         * - 이메일: test@example.com
         * - 비밀번호: password123
         *
         * 실제로는 서버가 사용자 정보를 DB에서 확인합니다
         */

        // 성공 메시지 표시 (선택 사항)
        alert('로그인 성공! 홈페이지로 이동합니다.')

        // 홈페이지로 리다이렉트
        router.push('/')
        /**
         * router.push('/')
         *
         * 역할: 프로그래밍 방식으로 홈페이지('/')로 이동
         * - 페이지 새로고침 없이 이동합니다
         * - 브라우저 히스토리에 추가됩니다
         * - 뒤로가기 버튼으로 돌아올 수 있습니다
         */
      } else {
        /**
         * 로그인 실패 시나리오
         *
         * 이메일 또는 비밀번호가 일치하지 않을 때
         */
        setError('이메일 또는 비밀번호가 올바르지 않습니다')
        setIsLoading(false)
        /**
         * 에러 발생 시:
         * - 에러 메시지 표시
         * - 로딩 상태 해제 (버튼 다시 활성화)
         */
      }
    }, 1500) // 1.5초 지연 (네트워크 요청 시뮬레이션)
  }

  // ============================================
  // UI 렌더링
  // ============================================

  return (
    <div className="w-full max-w-md">
      {/*
        컨테이너 스타일:
        - w-full: 부모 요소의 전체 너비
        - max-w-md: 최대 너비 28rem (448px)로 제한

        왜 최대 너비를 제한하나요?
        - 큰 화면에서 폼이 너무 넓어지는 것을 방지
        - 가독성과 사용성 향상
        - 일반적인 폼 디자인 best practice
      */}

      {/* 로그인 카드 */}
      <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
        {/*
          카드 스타일:
          - bg-white: 흰색 배경
          - rounded-2xl: 둥근 모서리 (1rem / 16px)
          - shadow-2xl: 매우 큰 그림자 효과
          - p-8: 모든 방향 padding 2rem (32px)
          - space-y-6: 자식 요소 간 세로 간격 1.5rem (24px)
        */}

        {/* 헤더 섹션 */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-gray-800">로그인</h1>
          {/*
            제목 스타일:
            - text-3xl: 큰 텍스트 (1.875rem / 30px)
            - font-bold: 굵은 글씨
            - text-gray-800: 진한 회색
          */}

          <p className="text-gray-600">
            계정에 로그인하세요
          </p>
          {/* text-gray-600: 중간 회색 (부제목) */}
        </div>

        {/* 에러 메시지 표시 */}
        {error && (
          <div
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
            role="alert"
            aria-live="polite"
          >
            {/*
              에러 메시지 스타일:
              - bg-red-50: 연한 빨간색 배경
              - border border-red-200: 빨간색 테두리
              - text-red-700: 진한 빨간색 텍스트
              - px-4 py-3: padding (가로 1rem, 세로 0.75rem)
              - rounded-lg: 둥근 모서리

              접근성 속성:
              - role="alert": 스크린 리더에게 알림임을 알림
              - aria-live="polite": 변경사항을 정중하게 알림
            */}
            <span className="font-semibold">오류:</span> {error}
            {/*
              {error}: JavaScript 표현식
              - error 상태 변수의 값을 표시합니다
              - 중괄호 {}로 감싸면 JavaScript 코드를 실행할 수 있습니다
            */}
          </div>
        )}

        {/* 로그인 폼 */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/*
            <form>: HTML 폼 요소
            - onSubmit: 폼 제출 시 실행할 함수
            - handleSubmit: 위에서 정의한 제출 핸들러
            - space-y-5: 자식 요소 간 세로 간격 1.25rem (20px)
          */}

          {/* 이메일 입력 필드 */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              {/*
                <label>: 입력 필드의 레이블
                - htmlFor="email": id가 "email"인 input과 연결
                - 레이블 클릭 시 해당 input에 포커스됩니다

                스타일:
                - block: 블록 레벨 요소 (한 줄 전체 차지)
                - text-sm: 작은 텍스트 (0.875rem / 14px)
                - font-medium: 중간 굵기
                - text-gray-700: 진한 회색
                - mb-2: 아래 margin 0.5rem (8px)
              */}
              이메일
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              required
              disabled={isLoading}
              aria-label="이메일 주소"
              aria-describedby="email-hint"
            />
            {/*
              <input> 속성 설명:

              기본 속성:
              - id="email": 고유 식별자 (label의 htmlFor과 연결)
              - type="email": 이메일 입력 타입 (키보드 최적화, 기본 검증)
              - value={email}: 현재 입력값 (상태와 연결)
              - onChange: 입력값 변경 시 실행
                - (e) => setEmail(e.target.value): 이벤트 핸들러
                - e.target.value: 현재 입력된 값
                - setEmail(): email 상태 업데이트
              - placeholder: 힌트 텍스트
              - required: 필수 입력 필드 (HTML5 유효성 검사)
              - disabled={isLoading}: 로딩 중 입력 비활성화

              스타일 클래스:
              - w-full: 전체 너비
              - px-4 py-3: padding (가로 1rem, 세로 0.75rem)
              - border border-gray-300: 회색 테두리
              - rounded-lg: 둥근 모서리
              - focus:outline-none: 기본 아웃라인 제거
              - focus:ring-2: 포커스 시 2px 링 효과
              - focus:ring-indigo-500: 인디고 색상 링
              - focus:border-transparent: 포커스 시 테두리 투명
              - transition-all duration-200: 모든 변화에 200ms 애니메이션

              접근성 속성:
              - aria-label: 스크린 리더용 레이블
              - aria-describedby: 추가 설명과 연결
            */}

            <p id="email-hint" className="mt-1 text-xs text-gray-500">
              {/* 입력 힌트 텍스트 */}
              예: test@example.com
            </p>
          </div>

          {/* 비밀번호 입력 필드 */}
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              비밀번호
            </label>

            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              required
              disabled={isLoading}
              aria-label="비밀번호"
              aria-describedby="password-hint"
            />
            {/*
              type="password"
              - 입력값을 별표나 점으로 가립니다 (보안)
              - 브라우저가 비밀번호 저장 기능을 제공합니다
            */}

            <p id="password-hint" className="mt-1 text-xs text-gray-500">
              예: password123 (테스트용)
            </p>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            aria-busy={isLoading}
          >
            {/*
              <button> 속성:
              - type="submit": 폼 제출 버튼
              - disabled={isLoading}: 로딩 중 버튼 비활성화
              - aria-busy: 스크린 리더에게 로딩 중임을 알림

              스타일 클래스:
              - w-full: 전체 너비
              - px-6 py-3: padding
              - bg-indigo-600: 인디고 배경
              - hover:bg-indigo-700: 마우스 오버 시 진한 인디고
              - text-white: 흰색 텍스트
              - font-semibold: 중간 굵기
              - rounded-lg: 둥근 모서리
              - shadow-lg: 큰 그림자
              - hover:shadow-xl: 마우스 오버 시 더 큰 그림자
              - transition-all duration-200: 모든 변화 애니메이션
              - transform hover:scale-105: 마우스 오버 시 1.05배 확대
              - disabled:opacity-50: 비활성화 시 반투명
              - disabled:cursor-not-allowed: 비활성화 시 금지 커서
              - disabled:transform-none: 비활성화 시 확대 효과 없음
            */}

            {isLoading ? (
              <span className="flex items-center justify-center">
                {/*
                  로딩 중 표시
                  - flex: Flexbox 레이아웃
                  - items-center: 세로 중앙 정렬
                  - justify-center: 가로 중앙 정렬
                */}

                {/* 로딩 스피너 */}
                <svg
                  className="animate-spin h-5 w-5 mr-3"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  {/*
                    SVG 아이콘:
                    - animate-spin: 회전 애니메이션 (Tailwind 내장)
                    - h-5 w-5: 크기 1.25rem (20px)
                    - mr-3: 오른쪽 margin 0.75rem (12px)
                    - aria-hidden="true": 스크린 리더에서 숨김 (장식용)
                  */}
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                로그인 중...
              </span>
            ) : (
              '로그인'
            )}
            {/*
              조건부 렌더링 (Conditional Rendering):
              - {isLoading ? A : B}
              - isLoading이 true면 A를 표시
              - isLoading이 false면 B를 표시
            */}
          </button>
        </form>

        {/* 추가 링크 */}
        <div className="text-center text-sm text-gray-600 space-y-2">
          <p>
            테스트 계정: test@example.com / password123
          </p>
          <p>
            <a
              href="/"
              className="text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
            >
              {/*
                링크 스타일:
                - text-indigo-600: 인디고 색상
                - hover:text-indigo-700: 마우스 오버 시 진한 인디고
                - hover:underline: 마우스 오버 시 밑줄
                - transition-colors: 색상 변화 애니메이션
              */}
              홈으로 돌아가기
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
