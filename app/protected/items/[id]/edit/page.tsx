'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { FoodItemForm } from '@/components/items/food-item-form'
import { DeleteConfirmDialog } from '@/components/items/delete-confirm-dialog'
import { useFoodItems } from '@/lib/mock/food-store'
import { type FoodItemFormValues } from '@/lib/schemas/food-item-schema'
import { Button } from '@/components/ui/button'

/**
 * 식재료 수정/삭제 페이지
 */
export default function EditItemPage() {
  const params = useParams()
  const id = params.id as string
  const router = useRouter()
  const { getItemById, updateItem, deleteItem } = useFoodItems()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const item = getItemById(id)

  // 존재하지 않는 항목 접근 처리
  if (!item) {
    return (
      <div className="p-4">
        <p className="text-sm text-muted-foreground">식재료를 찾을 수 없습니다.</p>
      </div>
    )
  }

  // FoodItem → FoodItemFormValues 변환
  const defaultValues: FoodItemFormValues = {
    name: item.name,
    category: item.category,
    quantity: item.quantity,
    location: item.location,
    purchased_at: item.purchased_at ?? undefined,
    expires_at: item.expires_at,
    memo: item.memo ?? undefined,
  }

  function handleUpdate(values: FoodItemFormValues) {
    updateItem(id, values)
    router.push('/protected/items')
  }

  function handleDelete() {
    deleteItem(id)
    router.push('/protected/items')
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-6">식재료 수정</h1>

      <FoodItemForm mode="edit" defaultValues={defaultValues} onSubmit={handleUpdate} />

      <div className="mt-6 pt-6 border-t">
        <Button
          variant="destructive"
          className="w-full"
          onClick={() => setDeleteDialogOpen(true)}
        >
          삭제하기
        </Button>
      </div>

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDelete}
        itemName={item.name}
      />
    </div>
  )
}
