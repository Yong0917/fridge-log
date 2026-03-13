'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import { FoodItem } from '@/types/food-item'
import { type FoodItemFormValues } from '@/lib/schemas/food-item-schema'
import { MOCK_FOOD_ITEMS } from '@/lib/mock/food-items'

/**
 * FoodItems Context 값 인터페이스
 * Phase 3에서 Provider를 Server Actions 기반으로 교체 시 이 인터페이스를 유지하면 소비자 컴포넌트 변경 불필요
 */
interface FoodItemsContextValue {
  items: FoodItem[]
  addItem: (values: FoodItemFormValues) => void
  updateItem: (id: string, values: FoodItemFormValues) => void
  deleteItem: (id: string) => void
  getItemById: (id: string) => FoodItem | undefined
}

const FoodItemsContext = createContext<FoodItemsContextValue | null>(null)

/**
 * FoodItems 상태 Provider (Phase 2 Mock 전용)
 * Phase 3 전환 시 이 파일 전체를 제거하고 Server Actions로 교체
 */
export function FoodItemsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<FoodItem[]>(MOCK_FOOD_ITEMS)

  function addItem(values: FoodItemFormValues) {
    const now = new Date().toISOString()
    const newItem: FoodItem = {
      id: crypto.randomUUID(),
      user_id: 'mock-user-id',
      name: values.name,
      category: values.category,
      quantity: values.quantity,
      location: values.location,
      purchased_at: values.purchased_at ?? '',
      expires_at: values.expires_at,
      memo: values.memo ?? null,
      created_at: now,
      updated_at: now,
    }
    setItems((prev) => [...prev, newItem])
  }

  function updateItem(id: string, values: FoodItemFormValues) {
    const now = new Date().toISOString()
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              name: values.name,
              category: values.category,
              quantity: values.quantity,
              location: values.location,
              purchased_at: values.purchased_at ?? '',
              expires_at: values.expires_at,
              memo: values.memo ?? null,
              updated_at: now,
            }
          : item
      )
    )
  }

  function deleteItem(id: string) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function getItemById(id: string): FoodItem | undefined {
    return items.find((item) => item.id === id)
  }

  return (
    <FoodItemsContext.Provider value={{ items, addItem, updateItem, deleteItem, getItemById }}>
      {children}
    </FoodItemsContext.Provider>
  )
}

/**
 * FoodItems Context 소비 훅
 * FoodItemsProvider 외부에서 호출 시 에러 throw
 */
export function useFoodItems(): FoodItemsContextValue {
  const context = useContext(FoodItemsContext)
  if (!context) {
    throw new Error('useFoodItems must be used within FoodItemsProvider')
  }
  return context
}
