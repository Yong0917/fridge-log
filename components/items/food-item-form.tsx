'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  foodItemSchema,
  FOOD_CATEGORIES,
  FOOD_LOCATIONS,
  type FoodItemFormValues,
} from '@/lib/schemas/food-item-schema'

interface FoodItemFormProps {
  defaultValues?: Partial<FoodItemFormValues>
  mode: 'create' | 'edit'
  onSubmit: (values: FoodItemFormValues) => void
}

export function FoodItemForm({ defaultValues, mode, onSubmit }: FoodItemFormProps) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FoodItemFormValues>({
    resolver: zodResolver(foodItemSchema),
    defaultValues: {
      quantity: 1,
      ...defaultValues,
    },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* 이름 */}
      <div className="space-y-1.5">
        <Label htmlFor="name">
          이름 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          placeholder="예: 당근"
          {...register('name')}
        />
        {errors.name && (
          <p className="text-sm text-destructive">{errors.name.message}</p>
        )}
      </div>

      {/* 카테고리 */}
      <div className="space-y-1.5">
        <Label htmlFor="category">
          카테고리 <span className="text-destructive">*</span>
        </Label>
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="category" className="w-full">
                <SelectValue placeholder="카테고리 선택" />
              </SelectTrigger>
              <SelectContent>
                {FOOD_CATEGORIES.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.category && (
          <p className="text-sm text-destructive">{errors.category.message}</p>
        )}
      </div>

      {/* 수량 */}
      <div className="space-y-1.5">
        <Label htmlFor="quantity">수량</Label>
        <Input
          id="quantity"
          type="number"
          min={1}
          {...register('quantity', { valueAsNumber: true })}
        />
        {errors.quantity && (
          <p className="text-sm text-destructive">{errors.quantity.message}</p>
        )}
      </div>

      {/* 보관 위치 */}
      <div className="space-y-1.5">
        <Label htmlFor="location">
          보관 위치 <span className="text-destructive">*</span>
        </Label>
        <Controller
          name="location"
          control={control}
          render={({ field }) => (
            <Select value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="location" className="w-full">
                <SelectValue placeholder="보관 위치 선택" />
              </SelectTrigger>
              <SelectContent>
                {FOOD_LOCATIONS.map((loc) => (
                  <SelectItem key={loc} value={loc}>
                    {loc}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.location && (
          <p className="text-sm text-destructive">{errors.location.message}</p>
        )}
      </div>

      {/* 구매일 */}
      <div className="space-y-1.5">
        <Label htmlFor="purchased_at">구매일</Label>
        <Input
          id="purchased_at"
          type="date"
          {...register('purchased_at')}
        />
      </div>

      {/* 유통기한 */}
      <div className="space-y-1.5">
        <Label htmlFor="expires_at">
          유통기한 <span className="text-destructive">*</span>
        </Label>
        <Input
          id="expires_at"
          type="date"
          {...register('expires_at')}
        />
        {errors.expires_at && (
          <p className="text-sm text-destructive">{errors.expires_at.message}</p>
        )}
      </div>

      {/* 메모 */}
      <div className="space-y-1.5">
        <Label htmlFor="memo">메모</Label>
        <textarea
          id="memo"
          rows={3}
          placeholder="선택 사항"
          {...register('memo')}
          className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-xs placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
        />
      </div>

      {/* 저장 버튼 */}
      <Button type="submit" className="w-full">
        {mode === 'create' ? '추가하기' : '수정하기'}
      </Button>
    </form>
  )
}
