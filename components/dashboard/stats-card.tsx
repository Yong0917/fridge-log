import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  label: string
  count: number
  colorClass?: string
}

export function StatsCard({ label, count, colorClass }: StatsCardProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <p className={cn('text-2xl font-bold', colorClass)}>{count}</p>
        <p className="text-sm text-muted-foreground mt-1">{label}</p>
      </CardContent>
    </Card>
  )
}
