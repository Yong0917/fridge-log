import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ExpiryBadge } from '@/components/items/expiry-badge'
import { FoodItem } from '@/types/food-item'
import { calculateDday, getExpiryStatus } from '@/lib/utils/food-status'

interface FoodItemCardProps {
  item: FoodItem
}

export function FoodItemCard({ item }: FoodItemCardProps) {
  const dday = calculateDday(item.expires_at)
  const status = getExpiryStatus(item.expires_at)
  const ddayLabel = dday === 0 ? 'D-0' : dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-semibold">{item.name}</h3>
              <ExpiryBadge status={status} />
            </div>
            <div className="flex items-center gap-3 mt-1.5 text-sm text-muted-foreground">
              <span>{item.category}</span>
              <span>·</span>
              <span>{item.location}</span>
              <span>·</span>
              <span className="font-medium text-foreground">{ddayLabel}</span>
            </div>
            {item.memo && (
              <p className="text-xs text-muted-foreground mt-1 truncate">{item.memo}</p>
            )}
          </div>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/protected/items/${item.id}/edit`}>수정</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
