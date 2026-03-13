import { FoodStatus } from '@/types/food-item'

/**
 * 유통기한까지 남은 일수(D-day) 계산
 * @param expiresAt 유통기한 날짜 문자열 (YYYY-MM-DD)
 * @returns 양수: 남은 일수, 0: 오늘 만료, 음수: 이미 만료됨
 */
export function calculateDday(expiresAt: string): number {
  // UTC 오프셋 방지: 'YYYY-MM-DDT00:00:00' 형식으로 파싱해 로컬 자정 기준으로 계산
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const expiry = new Date(expiresAt + 'T00:00:00')
  const diffMs = expiry.getTime() - today.getTime()
  return Math.floor(diffMs / (1000 * 60 * 60 * 24))
}

/**
 * D-day 숫자를 유통기한 상태로 변환
 * @param dday calculateDday() 반환값
 * @returns FoodStatus: '신선' | '주의' | '오늘만료' | '만료됨'
 */
export function getFoodStatus(dday: number): FoodStatus {
  if (dday >= 4) return '신선'    // D-4 이상: 신선
  if (dday >= 1) return '주의'    // D-1 ~ D-3: 주의
  if (dday === 0) return '오늘만료' // D-0: 오늘 만료
  return '만료됨'                  // D+1 이하: 만료됨
}

/**
 * 유통기한 상태별 Tailwind CSS 색상 클래스 반환
 * Badge 컴포넌트의 className에 직접 적용 가능
 * @param status FoodStatus
 * @returns Tailwind 배경색 + 텍스트색 클래스 문자열
 */
export function getStatusColorClass(status: FoodStatus): string {
  switch (status) {
    case '신선':    return 'bg-green-100 text-green-800'
    case '주의':    return 'bg-yellow-100 text-yellow-800'
    case '오늘만료': return 'bg-orange-100 text-orange-800'
    case '만료됨':  return 'bg-red-100 text-red-800'
  }
}

/**
 * 편의 함수: 유통기한 날짜 문자열에서 바로 상태 반환
 * @param expiresAt 유통기한 날짜 문자열 (YYYY-MM-DD)
 * @returns FoodStatus
 */
export function getExpiryStatus(expiresAt: string): FoodStatus {
  return getFoodStatus(calculateDday(expiresAt))
}
