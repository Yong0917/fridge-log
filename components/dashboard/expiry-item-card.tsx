import { Card, CardContent } from '@/components/ui/card'
import { ExpiryBadge } from '@/components/items/expiry-badge'
import { calculateDday, getExpiryStatus } from '@/lib/utils/food-status'

interface ExpiryItemCardProps {
  name: string
  expiresAt: string
  category: string
}

export function ExpiryItemCard({ name, expiresAt, category }: ExpiryItemCardProps) {
  const dday = calculateDday(expiresAt)
  const status = getExpiryStatus(expiresAt)
  const ddayLabel = dday === 0 ? 'D-0' : dday > 0 ? `D-${dday}` : `D+${Math.abs(dday)}`

  return (
    <Card>
      <CardContent className="flex items-center justify-between p-3">
        <div className="min-w-0">
          <p className="font-medium truncate">{name}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{category}</p>
        </div>
        <div className="flex items-center gap-2 ml-2 shrink-0">
          <span className="text-sm font-semibold">{ddayLabel}</span>
          <ExpiryBadge status={status} />
        </div>
      </CardContent>
    </Card>
  )
}
