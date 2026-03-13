# 냉장고 로그 (fridge-log) AI 개발 규칙

## 프로젝트 개요

- **앱**: 냉장고 식재료 유통기한 관리 웹앱 (Mobile First)
- **스택**: Next.js 15 (App Router) + TypeScript 5 + Supabase (Auth + PostgreSQL) + Tailwind CSS 3 + shadcn/ui
- **현재 단계**: Phase 0 (스캐폴딩 정리 + 기반 설정) → Phase 1 (UI 프로토타입) → Phase 2 (Mock CRUD) → Phase 3 (Supabase 연결)
- **인증(F010)**: 이미 구현 완료 — 수정 금지

---

## 디렉토리 구조 및 파일 배치 규칙

### 필수 위치

| 파일 종류 | 위치 |
|-----------|------|
| 인증 페이지 | `app/auth/` |
| 보호 페이지 (로그인 필요) | `app/protected/` |
| Server Actions | `app/actions/food-items.ts` |
| Supabase 브라우저 클라이언트 | `lib/supabase/client.ts` |
| Supabase 서버 클라이언트 | `lib/supabase/server.ts` |
| 미들웨어 세션 갱신 | `lib/supabase/proxy.ts` |
| 공통 유틸 | `lib/utils.ts` |
| 식재료 상태 유틸 | `lib/utils/food-status.ts` |
| Zod 스키마 | `lib/schemas/food-item-schema.ts` |
| Mock 데이터 | `lib/mock/food-items.ts` |
| Mock 상태 훅 | `lib/mock/food-store.ts` |
| 타입 정의 | `types/food-item.ts` |
| Supabase 자동생성 타입 | `types/supabase.ts` |
| shadcn/ui 컴포넌트 | `components/ui/` |
| 대시보드 컴포넌트 | `components/dashboard/` |
| 식재료 관련 컴포넌트 | `components/items/` |
| 미들웨어 엔트리포인트 | `proxy.ts` (루트, Next.js middleware 역할) |

### 예정 컴포넌트 파일명

- `components/dashboard/stats-card.tsx` — 요약 통계 카드
- `components/dashboard/expiry-item-card.tsx` — 만료 임박 식재료 카드
- `components/items/food-item-card.tsx` — 식재료 목록 카드
- `components/items/food-item-form.tsx` — 추가/수정 공용 폼
- `components/items/expiry-badge.tsx` — 유통기한 상태 뱃지
- `components/items/delete-confirm-dialog.tsx` — 삭제 확인 다이얼로그

---

## Supabase 클라이언트 사용 규칙

### 클라이언트 선택 기준

- **Client Component** → `import { createClient } from '@/lib/supabase/client'`
- **Server Component / Server Action** → `import { createClient } from '@/lib/supabase/server'`
- **미들웨어(`lib/supabase/proxy.ts`)** → `lib/supabase/proxy.ts` 내부 함수만 사용

### 절대 금지

- `const supabase = createClient()` 를 모듈 최상단(전역)에 선언 금지 — 매 함수/요청마다 새로 생성해야 함
- `lib/supabase/proxy.ts`에서 `createServerClient()`와 `supabase.auth.getClaims()` 사이에 어떤 코드도 삽입 금지

---

## 라우팅 및 미들웨어 규칙

### 공개 경로 (인증 불필요)

- `/` (루트)
- `/login/*`
- `/auth/*`

### 보호 경로 (로그인 필요)

- 위 경로 외 모든 경로 → 미인증 시 `/auth/login` 자동 리다이렉트

### 미들웨어

- 엔트리포인트: `proxy.ts` (루트, 파일명이 proxy.ts이지만 Next.js middleware 역할)
- 세션 갱신 로직: `lib/supabase/proxy.ts`의 `updateSession()`
- 정적 파일(`_next/static`, `_next/image`, `favicon.ico`, 이미지 확장자)은 미들웨어에서 제외

---

## shadcn/ui 사용 규칙

- 스타일: `new-york` (변경 금지)
- 컴포넌트 설치: `npx shadcn@latest add <component-name>`
- 설치된 컴포넌트 위치: `components/ui/` (직접 편집 최소화)
- 현재 설치된 컴포넌트: `badge`, `button`, `card`, `checkbox`, `dropdown-menu`, `input`, `label`
- 추가 설치 예정: `dialog`, `select`, `tabs`
- 아이콘: `lucide-react` 사용 (다른 아이콘 라이브러리 추가 금지)

---

## 코드 작성 규칙

### 언어 및 네이밍

- 변수명/함수명/파일명: **영어**
- 코드 주석: **한국어**
- TypeScript strict 모드 적용

### 폼 및 유효성 검사

- 폼 라이브러리: `react-hook-form`
- 스키마 검증: `zod`
- **단일 스키마 원칙**: `lib/schemas/food-item-schema.ts` 하나만 정의하고 클라이언트(React Hook Form)와 서버(Server Action) 양쪽에서 공용 사용
- 클라이언트/서버 스키마 중복 정의 금지

### Server Actions 규칙

- 위치: `app/actions/food-items.ts`
- 각 Action 내에서 `createClient()`로 새 Supabase 클라이언트 생성
- 인증 실패 시 반드시 `/auth/login` 리다이렉트 처리
- 데이터 변경 후 `revalidatePath()` 호출 필수

---

## 데이터 모델 규칙

### food_items 테이블 스키마

| 컬럼 | 타입 | 비고 |
|------|------|------|
| id | UUID | PK |
| user_id | UUID | FK → auth.users.id |
| name | text | 필수 |
| category | text | 채소/과일/육류/수산물/유제품/곡류/소스·양념/냉동식품/음료/기타 |
| quantity | integer | 기본값 1 |
| location | text | 냉장/냉동/실온/팬트리 |
| purchased_at | date | 기본값 오늘 |
| expires_at | date | 필수 |
| memo | text | nullable |
| created_at | timestamptz | 자동 생성 |
| updated_at | timestamptz | 트리거로 자동 갱신 |

### 유통기한 상태 계산 규칙

- **단일 진실 소스**: `lib/utils/food-status.ts` 에서만 계산 (클라이언트/서버 양쪽에서 import)
- 중복 계산 로직 작성 금지

| 상태 | 조건 | 뱃지 색상 |
|------|------|-----------|
| 신선 | D-4 이상 | 초록 |
| 주의 | D-1 ~ D-3 | 노랑 |
| 오늘만료 | D-0 | 주황 |
| 만료됨 | D+1 이하 | 빨강 |

### RLS 정책

- 모든 CRUD 작업에 `auth.uid() = user_id` 조건 필수
- RLS 없이 직접 데이터 접근 코드 작성 금지

---

## 개발 단계 의존성

```
Phase 0 (완료 필수) ───────────────────────────────┐
  - types/food-item.ts                              │
  - lib/utils/food-status.ts                        │
  - lib/schemas/food-item-schema.ts                 │
  - app/protected/layout.tsx (헤더 + 하단 탭)       │
  - shadcn 컴포넌트 설치 완료                       │
       │                                            │
       ▼                                            ▼
Phase 1 (정적 마크업)              Phase 3 (Supabase 설정)
  - 하드코딩 데이터 사용               - food_items 테이블 마이그레이션
  - 인터랙션 없음                      - RLS 정책 적용
       │                                    ▼
       ▼                          Server Actions 구현
Phase 2 (Mock CRUD)                    └── Phase 3 프론트-백 연결
  - useState 기반
  - lib/mock/ 사용
```

- **Phase 0 미완료 상태에서 Phase 1 이후 작업 시작 금지**
- **F010(인증)은 이미 완료** — 인증 관련 파일(`app/auth/`, `components/*-form.tsx`) 수정 최소화

---

## 페이지 라우트 구조

| 페이지 | 파일 경로 |
|--------|-----------|
| 대시보드 | `app/protected/page.tsx` |
| 식재료 목록 | `app/protected/items/page.tsx` |
| 식재료 추가 | `app/protected/items/new/page.tsx` |
| 식재료 수정 | `app/protected/items/[id]/edit/page.tsx` |
| 로그인 | `app/auth/login/page.tsx` |
| 회원가입 | `app/auth/sign-up/page.tsx` |

---

## 다중 파일 수정 시 동시 수정 필수 규칙

- `lib/schemas/food-item-schema.ts` 스키마 변경 → `types/food-item.ts` 타입 동기화 필수
- `food_items` 테이블 컬럼 추가/삭제 → `types/supabase.ts` 재생성 + `types/food-item.ts` + Zod 스키마 동시 업데이트
- 새 shadcn/ui 컴포넌트 설치 → `components.json` 자동 업데이트 확인 (수동 편집 금지)
- `app/protected/layout.tsx` 변경 → 하단 탭 내비게이션 경로와 실제 페이지 라우트 일치 확인

---

## 금지 사항

- `components/tutorial/` 내 컴포넌트 신규 사용 또는 수정 금지 (Phase 0에서 제거 예정)
- Supabase 클라이언트를 전역 변수나 모듈 레벨에 저장 금지
- `lib/supabase/proxy.ts` 내 `createServerClient()`와 `getClaims()` 사이에 코드 삽입 금지
- 단일 Zod 스키마 원칙 위반 — 클라이언트/서버 별도 스키마 정의 금지
- `lib/utils/food-status.ts` 외 다른 위치에 유통기한 상태 계산 로직 중복 작성 금지
- MVP 이후 기능 구현 금지: 소셜 로그인, 공유 냉장고, 웹 푸시, 레시피 추천, 고급 검색
- `components/ui/` 내 shadcn/ui 컴포넌트 직접 편집 금지 (커스텀 필요 시 래핑 컴포넌트 작성)
- `proxy.ts` (루트 미들웨어) 파일명 변경 금지 — Next.js 미들웨어로 동작 중

---

## AI 의사결정 기준

### Server Component vs Client Component 판단

- 데이터 조회만 필요 → **Server Component** (`async` 함수, `createClient()` from server)
- 상태(`useState`), 이벤트 핸들러, `useEffect` 필요 → **Client Component** (`'use client'` 지시어)
- 폼 제출 → Client Component + Server Action 조합

### Phase별 데이터 소스 판단

- Phase 1: 하드코딩 상수 데이터 사용
- Phase 2: `lib/mock/food-store.ts`의 `useFoodItems()` 훅 사용
- Phase 3: `app/actions/food-items.ts` Server Actions 사용 (Mock 훅 제거)

### 새 UI 컴포넌트 추가 시

1. `components/ui/`에 shadcn/ui 컴포넌트 존재 여부 확인
2. 없으면 `npx shadcn@latest add <name>` 설치
3. 비즈니스 로직 포함 컴포넌트는 `components/dashboard/` 또는 `components/items/`에 작성
