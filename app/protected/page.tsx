'use client'

import { StatsCard } from '@/components/dashboard/stats-card'
import { ExpiryItemCard } from '@/components/dashboard/expiry-item-card'
import { useFoodItems } from '@/lib/mock/food-store'
import { calculateDday } from '@/lib/utils/food-status'

/**
 * 대시보드 페이지
 */
export default function ProtectedPage() {
  const { items } = useFoodItems()

  const todayExpired = items.filter((item) => calculateDday(item.expires_at) === 0)
  const soonExpiring = items.filter((item) => {
    const d = calculateDday(item.expires_at)
    return d >= 1 && d <= 3
  })
  const fresh = items.filter((item) => calculateDday(item.expires_at) >= 4)
  const expired = items.filter((item) => calculateDday(item.expires_at) < 0)

  return (
    <div className="p-4 space-y-6">
      {/* 요약 통계 카드 */}
      <section>
        <h2 className="text-lg font-semibold mb-3">요약</h2>
        <div className="grid grid-cols-2 gap-3">
          <StatsCard label="전체" count={items.length} />
          <StatsCard label="신선" count={fresh.length} colorClass="text-green-600" />
          <StatsCard label="주의" count={soonExpiring.length} colorClass="text-yellow-600" />
          <StatsCard label="만료됨" count={expired.length} colorClass="text-red-600" />
        </div>
      </section>

      {/* 오늘 만료 목록 */}
      <section>
        <h2 className="text-lg font-semibold mb-3">오늘 만료</h2>
        {todayExpired.length === 0 ? (
          <p className="text-sm text-muted-foreground">오늘 만료되는 식재료가 없습니다.</p>
        ) : (
          <div className="space-y-2">
            {todayExpired.map((item) => (
              <ExpiryItemCard
                key={item.id}
                name={item.name}
                expiresAt={item.expires_at}
                category={item.category}
              />
            ))}
          </div>
        )}
      </section>

      {/* 임박(1~3일) 목록 */}
      <section>
        <h2 className="text-lg font-semibold mb-3">곧 만료 (1~3일)</h2>
        {soonExpiring.length === 0 ? (
          <p className="text-sm text-muted-foreground">임박한 식재료가 없습니다.</p>
        ) : (
          <div className="space-y-2">
            {soonExpiring.map((item) => (
              <ExpiryItemCard
                key={item.id}
                name={item.name}
                expiresAt={item.expires_at}
                category={item.category}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
