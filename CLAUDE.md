# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 프로젝트 개요

냉장고 로그(fridge-log) 앱 - Next.js 15 + Supabase 기반의 풀스택 웹 애플리케이션.

## 개발 명령어

```bash
npm run dev      # 개발 서버 실행 (localhost:3000)
npm run build    # 프로덕션 빌드
npm start        # 프로덕션 서버 실행
npm run lint     # ESLint 실행
```

## 환경 변수

`.env.local` 파일에 다음 변수 필요:
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` - Supabase anon 키

## 아키텍처

**인증 흐름:**
1. 이메일/비밀번호 로그인·회원가입 → Supabase Auth
2. 이메일 확인 OTP → `/auth/confirm` 처리
3. 세션은 쿠키 기반 (supabase-ssr)
4. `proxy.ts` (미들웨어) → 모든 요청에서 세션 검증
5. 미인증 사용자는 `/auth/login`으로 리다이렉트

**Supabase 클라이언트:**
- `lib/supabase/client.ts` - 브라우저 클라이언트 (Client Components)
- `lib/supabase/server.ts` - 서버 클라이언트 (Server Components, Server Actions)
- `lib/supabase/proxy.ts` - 미들웨어용 세션 갱신 (`updateSession()`)

> **주의 (Fluid compute 제약):** Supabase 클라이언트를 전역 변수에 저장하지 말 것. 매 요청/함수 호출마다 새 클라이언트를 생성해야 함.
>
> **미들웨어 주의:** `lib/supabase/proxy.ts`에서 `createServerClient()`와 `supabase.auth.getClaims()` 사이에 다른 코드를 절대 삽입하지 말 것. 세션이 예기치 않게 종료될 수 있음.

**라우트 구조:**
- `/app/auth/` - 인증 관련 페이지 (login, sign-up, confirm, forgot-password 등)
- `/app/protected/` - 인증 필요한 페이지
- `proxy.ts` (루트) - Next.js 미들웨어 역할 (파일명이 proxy.ts이지만 middleware 역할)

**미들웨어 보호 로직 (`lib/supabase/proxy.ts`):**
- `/`(루트), `/login/*`, `/auth/*` 경로는 인증 없이 접근 가능
- 그 외 모든 경로는 로그인 필요 → 미인증 시 `/auth/login` 리다이렉트
- `lib/utils.ts`의 `hasEnvVars`로 환경 변수 존재 여부 확인 (미설정 시 보호 로직 건너뜀)

**scaffolding 코드:**
- `components/tutorial/` - Supabase 템플릿 튜토리얼 컴포넌트. 실제 앱 개발 시 제거 필요.

**UI:**
- shadcn/ui (new-york 스타일) 컴포넌트 → `components/ui/`
- `components.json`으로 shadcn 설정 관리
- `npx shadcn@latest add <component>`로 컴포넌트 추가

## 주요 기술 스택

- **Next.js 15** (App Router), **React 19**, **TypeScript 5**
- **Supabase** (Auth + PostgreSQL)
- **Tailwind CSS 3** + **shadcn/ui**
- **next-themes** (다크모드)
