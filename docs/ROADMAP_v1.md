# 냉장고 로그 (fridge-log) 개발 로드맵

> 마지막 업데이트: 2026-03-13
> 버전: v1.2

## 프로젝트 개요

냉장고 식재료의 유통기한을 한눈에 파악해 음식물 낭비를 줄이는 모바일 퍼스트 웹 앱이다.
장을 직접 보고 냉장고를 관리하는 1인 가구 및 소가족을 대상으로 하며, 식재료 등록부터 만료 임박 경고까지 일상적인 냉장고 관리 흐름을 지원한다.
Next.js 15 + Supabase 기반 풀스택 구조로, 3단계 점진적 개발(UI 프로토타입 → 더미 데이터 CRUD → 실제 백엔드 연결)을 통해 빠른 UX 검증과 안정적인 프로덕션 출시를 동시에 달성한다.

---

## 성공 지표 (KPI)

- 식재료 등록 → 대시보드 확인까지 3-tap 이내 완료 가능
- 유통기한 상태(신선/주의/오늘만료/만료됨)를 색상 뱃지로 즉각 식별 가능
- 모든 CRUD 동작이 모바일(375px 기준) 화면에서 오류 없이 작동
- Phase 3 완료 후 Supabase RLS로 사용자 간 데이터 격리 100% 보장
- 로그인 ~ 식재료 추가 ~ 목록 확인 전체 흐름이 3초 이내 응답(LCP 기준)

---

## 기술 스택

| 영역 | 기술 | 선택 이유 |
|------|------|----------|
| 프레임워크 | Next.js 15 (App Router) | Server Actions, 파일 기반 라우팅, Vercel 최적 배포 |
| 언어 | TypeScript 5.6+ | 컴파일 타임 타입 안전성, 팀 생산성 향상 |
| UI 라이브러리 | React 19 | 최신 동시성 기능, Suspense 기반 로딩 처리 |
| 스타일링 | Tailwind CSS 3 + shadcn/ui (new-york) | Mobile First 유틸리티 CSS + 고품질 접근성 컴포넌트 |
| 아이콘 | Lucide React | shadcn/ui 기본 아이콘 세트, 트리셰이킹 지원 |
| 폼 & 검증 | React Hook Form 7.x + Zod | 비제어 컴포넌트 성능 + 런타임 스키마 검증 |
| 백엔드/DB | Supabase (Auth + PostgreSQL + RLS) | BaaS로 인증·DB·보안 정책을 단일 플랫폼에서 관리 |
| 데이터 처리 | Supabase Server Actions | Next.js 서버 사이드에서 직접 DB 접근, 클라이언트 노출 최소화 |
| 배포 | Vercel | Next.js 공식 최적화 플랫폼, 자동 프리뷰 배포 |
| 패키지 관리 | npm | 프로젝트 초기 설정 기준 |

---

## 개발 로드맵

### Phase 0: 프로젝트 정리 및 기반 설정 (1주) ✅ 완료

**목표**: 기존 Supabase 스캐폴딩 코드를 정리하고, 공통 타입·유틸·레이아웃을 구축해 이후 Phase의 개발 속도를 높인다.

**완료 기준**:
- `components/tutorial/` 스캐폴딩 컴포넌트 제거 완료
- `food_items` TypeScript 타입 정의 파일 생성 완료
- 유통기한 상태 계산 유틸 함수 구현 및 단위 테스트 통과
- 공통 레이아웃(헤더 + 하단 탭 내비게이션) 마크업 완성
- 필요한 shadcn/ui 컴포넌트 설치 완료

#### 태스크

- [x] `components/tutorial/` 디렉토리 및 관련 import 제거 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] `types/food-item.ts` 파일 생성 — `FoodItem` 인터페이스, 카테고리·보관위치 enum 정의 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] `lib/utils/food-status.ts` 유틸 작성 — D-day 계산, 상태(신선/주의/오늘만료/만료됨) 반환, 상태별 색상 클래스 반환 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 보호 라우트 공통 레이아웃 (`app/protected/layout.tsx`) 작성 — 헤더(로고 + 로그아웃 버튼), 하단 탭 내비게이션(홈/목록/추가) | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] shadcn/ui 컴포넌트 설치 — Badge, Card, Dialog, Select, Tabs | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] Zod 식재료 폼 스키마 (`lib/schemas/food-item-schema.ts`) 작성 — 필수/선택 필드 유효성 규칙 정의 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] `app/page.tsx` 루트 페이지를 대시보드(`/protected`)로 리다이렉트 설정 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🟡 중간

---

### Phase 1: UI 프로토타입 (1.5주) ✅ 완료

**목표**: 하드코딩된 샘플 데이터로 모든 화면의 레이아웃과 컴포넌트를 정적으로 구현해 "화면이 이렇게 생겼다"를 빠르게 확인한다.

**완료 기준**:
- 대시보드, 식재료 목록, 식재료 추가, 식재료 수정 4개 페이지 정적 마크업 완성
- 모바일(375px) 기준 레이아웃 깨짐 없음
- 유통기한 상태 뱃지(색상 4종) 시각적으로 구분 가능
- 페이지 간 링크 이동 동작 확인

#### 태스크

**대시보드 (F006, F007)**
- [x] `app/protected/page.tsx` 대시보드 정적 마크업 구현 — 섹션: 오늘 만료 목록, 임박 목록, 요약 통계 카드 4종(전체/신선/주의/만료) | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 대시보드 요약 통계 카드 컴포넌트 (`components/dashboard/stats-card.tsx`) 작성 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] 대시보드 만료 임박 식재료 카드 컴포넌트 (`components/dashboard/expiry-item-card.tsx`) 작성 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음

**식재료 목록 페이지 (F002, F003)**
- [x] `app/protected/items/page.tsx` 식재료 목록 정적 마크업 구현 — 상태 탭 필터(전체/신선/주의/오늘만료/만료됨), 식재료 카드 목록 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 식재료 목록 카드 컴포넌트 (`components/items/food-item-card.tsx`) 작성 — 이름, 카테고리, 보관위치, D-day 표시, 상태 뱃지, 수정 버튼 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 유통기한 상태 뱃지 컴포넌트 (`components/items/expiry-badge.tsx`) 작성 — 상태별 색상(초록/노랑/주황/빨강) 및 텍스트 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음

**식재료 추가 페이지 (F001)**
- [x] `app/protected/items/new/page.tsx` 식재료 추가 폼 정적 마크업 구현 — 7개 필드(이름/카테고리/수량/보관위치/구매일/유통기한/메모), 저장 버튼 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 공용 식재료 폼 컴포넌트 (`components/items/food-item-form.tsx`) 작성 — 추가/수정 페이지 공용 사용 고려한 구조 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음

**식재료 수정 페이지 (F004, F005)**
- [x] `app/protected/items/[id]/edit/page.tsx` 식재료 수정 폼 정적 마크업 구현 — 기존 값 하드코딩 미리 채움, 저장/삭제 버튼 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] 삭제 확인 Dialog 컴포넌트 (`components/items/delete-confirm-dialog.tsx`) 작성 — "정말 삭제하시겠습니까?" 확인/취소 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🟡 중간

---

### Phase 2: 더미 데이터 기반 CRUD 개발 (1.5주) ✅ 완료

**목표**: Mock 데이터 배열 + `useState`로 CRUD 인터랙션과 UX 흐름(추가·수정·삭제·필터링)을 Supabase 연동 전에 클라이언트에서 완전히 검증한다.

**완료 기준**:
- 샘플 식재료 10개 이상으로 전체 CRUD 동작 확인
- 탭 필터 전환 시 상태별 목록 정확히 필터링
- 폼 유효성 검사(필수 필드 누락, 날짜 형식 오류) 에러 메시지 표시
- 삭제 다이얼로그 → 확인 → 목록에서 항목 제거 동작
- 추가/수정/삭제 후 자동으로 식재료 목록 페이지로 이동

#### 태스크

**Mock 데이터 및 상태 관리**
- [x] `lib/mock/food-items.ts` Mock 데이터 배열 작성 — 10개 이상의 다양한 카테고리·상태 식재료 샘플 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] `lib/mock/food-store.tsx` 클라이언트 상태 관리 훅 작성 — `useFoodItems()` : Context + useState 기반 CRUD 함수(추가/수정/삭제/조회) 제공 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음

**식재료 목록 인터랙션 (F002, F003)**
- [x] 식재료 목록 페이지에 탭 필터 인터랙션 연결 — 탭 클릭 시 상태별 목록 필터링, 유통기한 오름차순 정렬 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음

**식재료 추가 인터랙션 (F001)**
- [x] 식재료 추가 폼에 React Hook Form + Zod 연결 — 필드 유효성 검사, 에러 메시지 표시 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🔴 높음
- [x] 식재료 추가 저장 시 Mock 상태에 항목 추가 후 목록 페이지로 `router.push()` 이동 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음

**식재료 수정·삭제 인터랙션 (F004, F005)**
- [x] 수정 페이지 진입 시 `id`로 Mock 데이터 조회 후 폼 초기값 채우기 (`useForm defaultValues`) | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] 식재료 수정 저장 시 Mock 상태 업데이트 후 목록 페이지 이동 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [x] 삭제 확인 Dialog 연결 — 확인 클릭 시 Mock 상태에서 항목 제거 후 목록 페이지 이동 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🔴 높음

**대시보드 인터랙션 (F006, F007)**
- [x] 대시보드를 Mock 데이터와 연결 — 오늘 만료/1~3일 임박 목록 자동 필터링, 요약 통계 카드 건수 계산 | 담당: 프론트엔드 | 예상: 1d | 우선순위: 🟡 중간

---

### Phase 3: 실제 백엔드 연결 (2주)

**목표**: Supabase Server Actions으로 데이터 영속성을 확보하고, RLS 정책으로 사용자별 데이터를 격리해 프로덕션 준비를 완료한다.

**완료 기준**:
- `food_items` 테이블 마이그레이션 적용 완료
- RLS 정책으로 본인 데이터만 CRUD 가능 (타 사용자 데이터 접근 불가 확인)
- 전체 CRUD가 실제 Supabase DB에 영속적으로 저장됨
- 페이지 새로고침 후에도 데이터 유지
- Vercel 프리뷰 배포에서 E2E 동작 확인

#### 태스크

**Supabase DB 설정 (F011)**
- [ ] `food_items` 테이블 마이그레이션 SQL 작성 — 전체 컬럼, 외래키(user_id → auth.users), 인덱스(user_id, expires_at) | 담당: 백엔드 | 예상: 1d | 우선순위: 🔴 높음
- [ ] Supabase RLS 정책 적용 — SELECT/INSERT/UPDATE/DELETE 모두 `auth.uid() = user_id` 조건 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] `updated_at` 자동 갱신 트리거 함수 작성 및 적용 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🟡 중간
- [ ] Supabase TypeScript 타입 자동 생성 (`supabase gen types typescript`) 및 `types/supabase.ts` 업데이트 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🟡 중간

**Server Actions 구현**
- [ ] `app/actions/food-items.ts` Server Actions 파일 생성 — `createFoodItem()` 구현 (Zod 서버 사이드 검증 포함) | 담당: 백엔드 | 예상: 1d | 우선순위: 🔴 높음
- [ ] `getFoodItems()` Server Action 구현 — 현재 유저의 전체 식재료 조회, `expires_at` 오름차순 정렬 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] `getFoodItemById()` Server Action 구현 — 단건 조회 (수정 페이지 초기값 로딩용) | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] `updateFoodItem()` Server Action 구현 — id + 변경 필드 업데이트, RLS 적용 확인 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] `deleteFoodItem()` Server Action 구현 — id 기반 삭제, RLS 적용 확인 | 담당: 백엔드 | 예상: 0.5d | 우선순위: 🔴 높음

**프론트엔드 백엔드 연결**
- [ ] 식재료 목록 페이지를 Server Component로 전환 — `getFoodItems()` 호출, Mock 훅 제거 | 담당: 풀스택 | 예상: 1d | 우선순위: 🔴 높음
- [ ] 식재료 추가 페이지 폼 제출을 `createFoodItem()` Server Action으로 교체 | 담당: 풀스택 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] 식재료 수정 페이지 초기값 로딩을 `getFoodItemById()`, 저장을 `updateFoodItem()` Server Action으로 교체 | 담당: 풀스택 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] 삭제 동작을 `deleteFoodItem()` Server Action으로 교체, 삭제 후 `revalidatePath()` 처리 | 담당: 풀스택 | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] 대시보드를 Server Component로 전환 — `getFoodItems()` 결과에서 오늘 만료/임박/통계 서버 사이드 계산 | 담당: 풀스택 | 예상: 1d | 우선순위: 🟡 중간
- [ ] 로딩 상태 처리 — `loading.tsx` 또는 Suspense fallback 추가 (목록, 대시보드) | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🟡 중간
- [ ] 에러 상태 처리 — `error.tsx` 또는 toast 알림으로 Server Action 실패 피드백 | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🟡 중간

**배포 및 검증**
- [ ] Vercel 환경 변수 설정 — `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | 담당: DevOps | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] E2E 수동 검증 — 회원가입 → 식재료 추가 → 목록 확인 → 수정 → 삭제 전체 흐름 | 담당: QA | 예상: 0.5d | 우선순위: 🔴 높음
- [ ] 스캐폴딩 잔여 코드 최종 정리 (`hero.tsx`, `deploy-button.tsx`, `env-var-warning.tsx` 등 미사용 컴포넌트 제거) | 담당: 프론트엔드 | 예상: 0.5d | 우선순위: 🟢 낮음

---

## 전체 일정 요약

| Phase | 내용 | 기간 | 누적 |
|-------|------|------|------|
| Phase 0 | 프로젝트 정리 및 기반 설정 | 1주 | 1주 |
| Phase 1 | UI 프로토타입 | 1.5주 | 2.5주 |
| Phase 2 | 더미 데이터 기반 CRUD 개발 | 1.5주 | 4주 |
| Phase 3 | 실제 백엔드 연결 | 2주 | 6주 |

> 1인 개발 기준 추정. 팀 규모에 따라 Phase 1~2를 병렬 진행 가능.

---

## 리스크 및 완화 전략

| 리스크 | 영향도 | 발생 가능성 | 완화 전략 |
|--------|--------|-------------|----------|
| Supabase RLS 정책 오작동으로 타 사용자 데이터 노출 | 높음 | 중간 | Phase 3 시작 전 RLS 정책 전용 SQL 테스트 케이스 작성. 다른 계정으로 크로스 테스트 필수 |
| Server Actions와 Zod 스키마 중복 정의로 클라이언트/서버 검증 불일치 | 중간 | 높음 | `lib/schemas/food-item-schema.ts` 단일 Zod 스키마를 클라이언트(React Hook Form) + 서버(Server Action) 공용으로 사용 |
| 날짜 피커 모바일 UX 미흡 (shadcn/ui 기본 `<input type="date">` 브라우저별 차이) | 중간 | 높음 | Phase 1에서 iOS Safari 기준 날짜 입력 UX 검증. 필요 시 커스텀 날짜 피커 도입 검토 |
| `updated_at` 자동 갱신 미처리로 데이터 정합성 오류 | 중간 | 낮음 | DB 트리거로 자동 갱신 처리 (Phase 3 태스크 포함) |
| Phase 2 Mock 상태와 Phase 3 Server Actions 간 데이터 구조 불일치로 리팩토링 비용 발생 | 중간 | 중간 | Phase 0에서 `FoodItem` 타입을 확정한 후 Mock 데이터도 동일 타입으로 작성 |
| 인증 세션 만료 시 Server Actions 에러 처리 누락 | 높음 | 중간 | Server Actions에서 `supabase.auth.getUser()` 실패 시 `/auth/login` 리다이렉트 처리 추가 |

---

## 기술적 의존성

```
[Phase 0 완료] ─────────────────────────────────────┐
  FoodItem 타입 정의                                  │
  food-status 유틸                                    │
  Zod 스키마                                          │
  공통 레이아웃                                       │
        │                                             │
        ▼                                             ▼
[Phase 1] UI 프로토타입              [Phase 3] Supabase 테이블 마이그레이션
  대시보드 마크업                       food_items 테이블
  목록 페이지 마크업                     RLS 정책
  추가/수정 폼 마크업                    TypeScript 타입 재생성
  삭제 Dialog                                │
        │                                    ▼
        ▼                          Server Actions 구현
[Phase 2] Mock CRUD 인터랙션           (create/read/update/delete)
  useFoodItems() 훅                              │
  탭 필터 인터랙션                               │
  폼 유효성 검사                                 │
  추가/수정/삭제 UX 흐름                         │
        │                                    │
        └─────────────── 병합 ───────────────┘
                         │
                         ▼
              [Phase 3] 프론트엔드 백엔드 연결
                Server Component 전환
                Mock 훅 → Server Actions 교체
                revalidatePath 처리
                로딩/에러 상태 처리
                         │
                         ▼
                    Vercel 배포 및 E2E 검증
```

**핵심 의존성 규칙**:
- Phase 1, 2는 Phase 0의 타입·유틸·스키마 완료 후 시작
- Phase 1과 Phase 2는 순차적으로 진행 (Phase 1 마크업 확정 후 Phase 2 인터랙션 연결)
- Phase 3 DB 설정(테이블 + RLS)은 Server Actions 구현 이전에 완료
- F010(인증)은 이미 구현 완료 — Phase 0 시작 시점부터 사용 가능

---

## 보류 사항 및 미결 질문

1. **날짜 피커 컴포넌트 선택**: shadcn/ui의 Calendar + Popover 조합을 사용할지, 브라우저 기본 `<input type="date">`를 사용할지 미결정. iOS Safari에서 `<input type="date">` 가 미지원 이슈 확인 필요.

2. **수량 단위 표시**: `quantity` 필드가 정수형이나 단위(개, g, ml 등)에 대한 PRD 명세 없음. MVP에서는 숫자만 저장하고 단위는 메모 필드에 자유 입력하도록 처리할지 결정 필요.

3. **대시보드 "추가" 버튼 위치**: PRD에서 "FAB 또는 헤더 버튼"으로 표기됨. 모바일 UX 기준 구체적인 위치(우하단 FAB vs 헤더 우측)를 Phase 1에서 확정 필요.

4. **식재료 목록 빈 상태(Empty State) UI**: 식재료가 0개일 때 또는 탭 필터 결과가 없을 때 보여줄 빈 상태 화면 명세 없음. 별도 컴포넌트 설계 필요.

5. **Mock 상태 관리 범위**: Phase 2에서 `useFoodItems()` 훅을 Context API로 구현할지 prop drilling으로 처리할지 결정 필요. (Phase 3에서 Server Component로 전환 시 상태 구조 변경 최소화 고려)

6. **`updated_at` 처리 방식**: DB 트리거로 자동 갱신할지, Server Action에서 명시적으로 `new Date()` 값을 전달할지 결정 필요.

7. **인증 에러 페이지**: 현재 `app/auth/error/` 경로가 존재하나 실제 에러 처리 연결 여부 확인 필요.

---

## 변경 이력

| 버전 | 날짜 | 변경 내용 |
|------|------|----------|
| v1.0 | 2026-03-13 | 최초 작성 — PRD v1 기반 3단계 개발 전략 로드맵 |
| v1.1 | 2026-03-13 | Phase 0, Phase 1 완료 표시 |
| v1.2 | 2026-03-13 | Phase 2 완료 표시 — Mock CRUD 전체 구현 완료 (food-items.ts, food-store.tsx, 탭 필터, 폼 연결, 대시보드 연동) |
