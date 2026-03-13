'use client'

import { useRouter } from 'next/navigation'
import { FoodItemForm } from '@/components/items/food-item-form'
import { useFoodItems } from '@/lib/mock/food-store'
import { type FoodItemFormValues } from '@/lib/schemas/food-item-schema'

/**
 * 식재료 추가 페이지
 */
export default function NewItemPage() {
  const { addItem } = useFoodItems()
  const router = useRouter()

  function handleSubmit(values: FoodItemFormValues) {
    addItem(values)
    router.push('/protected/items')
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-6">식재료 추가</h1>
      <FoodItemForm mode="create" onSubmit={handleSubmit} />
    </div>
  )
}
