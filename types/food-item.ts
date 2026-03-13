/**
 * 식재료 카테고리 타입
 * food_items 테이블의 category 컬럼과 동일한 값 목록
 */
export type FoodCategory =
  | '채소'
  | '과일'
  | '육류'
  | '수산물'
  | '유제품'
  | '곡류'
  | '소스·양념'
  | '냉동식품'
  | '음료'
  | '기타'

/**
 * 식재료 보관 위치 타입
 * food_items 테이블의 location 컬럼과 동일한 값 목록
 */
export type FoodLocation = '냉장' | '냉동' | '실온' | '팬트리'

/**
 * 유통기한 상태 타입
 * lib/utils/food-status.ts에서 계산 후 반환되는 상태값
 */
export type FoodStatus = '신선' | '주의' | '오늘만료' | '만료됨'

/**
 * 식재료 인터페이스
 * food_items 테이블 스키마와 1:1 대응
 * Phase 3에서 Supabase 자동 생성 타입(types/supabase.ts)으로 교체 또는 확장 예정
 */
export interface FoodItem {
  /** 고유 식별자 (UUID) */
  id: string
  /** 소유 유저 ID (FK → auth.users.id) */
  user_id: string
  /** 식재료 이름 (필수) */
  name: string
  /** 카테고리 */
  category: FoodCategory
  /** 수량 (양의 정수, 기본값 1) */
  quantity: number
  /** 보관 위치 */
  location: FoodLocation
  /** 구매일 (YYYY-MM-DD) */
  purchased_at: string
  /** 유통기한 (YYYY-MM-DD, 필수) */
  expires_at: string
  /** 메모 (선택) */
  memo: string | null
  /** 생성 일시 (ISO timestamptz, 자동 생성) */
  created_at: string
  /** 수정 일시 (ISO timestamptz, 트리거 자동 갱신) */
  updated_at: string
}
