import { z } from 'zod'

/**
 * 식재료 카테고리 목록 (Zod enum 및 select 옵션용)
 * types/food-item.ts의 FoodCategory와 동일한 값 목록
 */
export const FOOD_CATEGORIES = [
  '채소', '과일', '육류', '수산물', '유제품',
  '곡류', '소스·양념', '냉동식품', '음료', '기타',
] as const

/**
 * 식재료 보관 위치 목록 (Zod enum 및 select 옵션용)
 * types/food-item.ts의 FoodLocation과 동일한 값 목록
 */
export const FOOD_LOCATIONS = ['냉장', '냉동', '실온', '팬트리'] as const

/**
 * 식재료 추가/수정 폼 Zod 유효성 검사 스키마
 * 단일 스키마 원칙: 클라이언트(React Hook Form)와 서버(Server Action) 양쪽에서 공용 사용
 */
export const foodItemSchema = z.object({
  /** 식재료 이름 (필수) */
  name: z.string().min(1, { message: '식재료 이름을 입력해주세요' }),

  /** 카테고리 (필수) */
  category: z.enum(FOOD_CATEGORIES, { error: '카테고리를 선택해주세요' }),

  /** 수량 (양의 정수, 기본값 1) */
  quantity: z
    .number({ error: '수량은 숫자여야 합니다' })
    .int({ message: '수량은 정수여야 합니다' })
    .min(1, { message: '수량은 1 이상이어야 합니다' }),

  /** 보관 위치 (필수) */
  location: z.enum(FOOD_LOCATIONS, { error: '보관 위치를 선택해주세요' }),

  /** 구매일 (YYYY-MM-DD, 선택) */
  purchased_at: z.string().optional(),

  /** 유통기한 (YYYY-MM-DD, 필수) */
  expires_at: z.string().min(1, { message: '유통기한을 입력해주세요' }),

  /** 메모 (선택) */
  memo: z.string().optional(),
})

/** 폼 입력값 타입 — React Hook Form의 제네릭 타입으로 사용 */
export type FoodItemFormValues = z.infer<typeof foodItemSchema>
