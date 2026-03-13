import { Badge } from '@/components/ui/badge'
import { FoodStatus } from '@/types/food-item'
import { getStatusColorClass } from '@/lib/utils/food-status'

interface ExpiryBadgeProps {
  status: FoodStatus
}

export function ExpiryBadge({ status }: ExpiryBadgeProps) {
  return (
    <Badge variant="outline" className={getStatusColorClass(status)}>
      {status}
    </Badge>
  )
}
