import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { UserFilters } from '../types'

interface Props {
  total: number
  filters: UserFilters
  onFilterChange: (key: keyof UserFilters, value: string | number) => void
  onLimitChange: (limit: number) => void
}

const PAGE_SIZES = [10, 20, 50]

export function Pagination({ total, filters, onFilterChange, onLimitChange }: Props) {
  const { page, limit } = filters
  const totalPages = Math.ceil(total / limit)
  const start = (page - 1) * limit + 1
  const end = Math.min(page * limit, total)

  if (total === 0) return null

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
      <span className="text-sm text-muted-foreground">
        Showing{' '}
        <span className="font-medium text-foreground">{start}–{end}</span>
        {' '}of{' '}
        <span className="font-medium text-foreground">{total.toLocaleString()}</span> users
      </span>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>Rows</span>
          <Select
            value={String(limit)}
            onValueChange={(v) => onLimitChange(Number(v))}
          >
            <SelectTrigger className="h-8 w-[70px] text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PAGE_SIZES.map((s) => (
                <SelectItem key={s} value={String(s)}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-1">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            disabled={page <= 1}
            onClick={() => onFilterChange('page', page - 1)}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="min-w-[80px] text-center text-sm text-muted-foreground">
            {page} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            disabled={page >= totalPages}
            onClick={() => onFilterChange('page', page + 1)}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
