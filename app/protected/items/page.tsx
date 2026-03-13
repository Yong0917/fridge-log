'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FoodItemCard } from '@/components/items/food-item-card'
import { FoodItem } from '@/types/food-item'
import { getExpiryStatus } from '@/lib/utils/food-status'
import { useFoodItems } from '@/lib/mock/food-store'

const TAB_STATUS = ['전체', '신선', '주의', '오늘만료', '만료됨'] as const
type TabStatus = typeof TAB_STATUS[number]

function filterItems(items: FoodItem[], tab: TabStatus): FoodItem[] {
  const filtered = tab === '전체'
    ? items
    : items.filter((item) => getExpiryStatus(item.expires_at) === tab)
  // 유통기한 오름차순 정렬
  return [...filtered].sort((a, b) => a.expires_at.localeCompare(b.expires_at))
}

/**
 * 식재료 목록 페이지
 */
export default function ItemsPage() {
  const { items } = useFoodItems()
  const searchParams = useSearchParams()
  const router = useRouter()

  const activeTab = (searchParams.get('tab') ?? '전체') as TabStatus

  function handleTabChange(tab: string) {
    router.replace('/protected/items?tab=' + encodeURIComponent(tab))
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">식재료 목록</h1>
      <Tabs value={activeTab} onValueChange={handleTabChange}>
        <TabsList className="w-full mb-4 overflow-x-auto">
          {TAB_STATUS.map((tab) => (
            <TabsTrigger key={tab} value={tab} className="flex-1 text-xs">
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>

        {TAB_STATUS.map((tab) => {
          const filteredItems = filterItems(items, tab)
          return (
            <TabsContent key={tab} value={tab}>
              {filteredItems.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-8">
                  해당 식재료가 없습니다.
                </p>
              ) : (
                <div className="space-y-3">
                  {filteredItems.map((item) => (
                    <FoodItemCard key={item.id} item={item} />
                  ))}
                </div>
              )}
            </TabsContent>
          )
        })}
      </Tabs>
    </div>
  )
}
