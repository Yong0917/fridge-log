---
name: fridge-log 프로젝트 기본 정보
description: fridge-log 앱의 PRD 분석 결과 및 로드맵 작성 시 적용한 패턴과 결정 사항
type: project
---

## 프로젝트 핵심 정보

- 앱명: 냉장고 로그 (fridge-log)
- 목적: 냉장고 식재료 유통기한 관리로 음식물 낭비 감소
- 타겟: 1인 가구, 소가족 (장을 직접 보는 사람)
- 로드맵 파일: `docs/ROADMAP_v1.md` (2026-03-13 작성)

**Why:** PRD 기반 최초 로드맵 작성. 이후 업데이트 시 버전 이력 관리 필요.
**How to apply:** 로드맵 업데이트 시 `docs/ROADMAP_v1.md`를 기준으로 변경 이력 섹션에 추가.

## 주요 기술 결정

- 인증(F010): 이미 구현 완료 — Supabase Auth 이메일/비밀번호
- 폼 검증: Zod 스키마를 `lib/schemas/food-item-schema.ts` 단일 파일로 클라이언트/서버 공용
- 상태 계산: `lib/utils/food-status.ts` — D-day 계산 + 상태(신선/주의/오늘만료/만료됨) + 색상 클래스 반환
- 데이터 타입: `types/food-item.ts` — FoodItem 인터페이스, 카테고리/보관위치 enum

## 3단계 개발 전략 Phase 구성 패턴

Phase 0 (1주): 스캐폴딩 정리 + 공통 타입/유틸/레이아웃 → 이후 Phase의 기반
Phase 1 (1.5주): 하드코딩 샘플 데이터로 정적 마크업 확정
Phase 2 (1.5주): Mock 데이터 + useState CRUD로 UX 흐름 검증
Phase 3 (2주): Supabase Server Actions 연동 + RLS 정책 적용

**Why:** PRD에서 명시한 3단계 전략. UI 확정 후 백엔드 연결로 재작업 최소화.

## 자주 누락되는 요구사항 (이 프로젝트에서 발견)

- 빈 상태(Empty State) UI 명세 없음
- 수량 단위(g, ml, 개) 명세 없음
- 날짜 피커 컴포넌트 종류 미결정 (iOS Safari 호환성 이슈)
- 인증 에러 후 리다이렉트 처리 명세 없음
