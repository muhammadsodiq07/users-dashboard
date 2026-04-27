import { useCallback, useEffect, useRef, useState } from 'react'
import { Search, X, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { UserFilters } from '../types'

const DEPARTMENTS = [
  'Engineering', 'Marketing', 'Sales', 'Support', 'Research',
  'Human Resources', 'Accounting', 'Legal', 'Product Management',
  'Training', 'Services', 'Business Development',
]

interface Props {
  filters: UserFilters
  onFilterChange: (key: keyof UserFilters, value: string | number) => void
  onClear: () => void
  hasActive: boolean
}

export function UserFilters({ filters, onFilterChange, onClear, hasActive }: Props) {
  const [searchValue, setSearchValue] = useState(filters.q)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Sync external q into local state when URL changes externally
  useEffect(() => {
    setSearchValue(filters.q)
  }, [filters.q])

  const handleSearch = useCallback(
    (value: string) => {
      setSearchValue(value)
      if (debounceRef.current) clearTimeout(debounceRef.current)
      debounceRef.current = setTimeout(() => {
        onFilterChange('q', value)
      }, 300)
    },
    [onFilterChange]
  )

  const activeChips = [
    filters.q && { key: 'q', label: `Search: "${filters.q}"` },
    filters.department && { key: 'department', label: `Dept: ${filters.department}` },
    filters.gender && { key: 'gender', label: `Gender: ${filters.gender}` },
    filters.ageMin && { key: 'ageMin', label: `Age ≥ ${filters.ageMin}` },
    filters.ageMax && { key: 'ageMax', label: `Age ≤ ${filters.ageMax}` },
  ].filter(Boolean) as { key: keyof UserFilters; label: string }[]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users…"
            className="pl-9"
            value={searchValue}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </div>

        {/* Department */}
        <Select
          value={filters.department || '_all'}
          onValueChange={(v) => onFilterChange('department', v === '_all' ? '' : v)}
        >
          <SelectTrigger className="w-[180px]">
            <SlidersHorizontal className="h-3.5 w-3.5 mr-2 text-muted-foreground" />
            <SelectValue placeholder="Department" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="_all">All departments</SelectItem>
            {DEPARTMENTS.map((d) => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Gender toggle */}
        <div className="flex rounded-lg border border-border overflow-hidden text-sm">
          {(['', 'male', 'female'] as const).map((g) => (
            <button
              key={g}
              onClick={() => onFilterChange('gender', g)}
              className={`px-3 py-1.5 transition-colors ${
                filters.gender === g
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background text-muted-foreground hover:bg-secondary'
              }`}
            >
              {g === '' ? 'All' : g.charAt(0).toUpperCase() + g.slice(1)}
            </button>
          ))}
        </div>

        {/* Age range */}
        <div className="flex items-center gap-1.5">
          <Input
            type="number"
            placeholder="Min age"
            className="w-20"
            value={filters.ageMin}
            onChange={(e) => onFilterChange('ageMin', e.target.value)}
          />
          <span className="text-muted-foreground text-sm">–</span>
          <Input
            type="number"
            placeholder="Max age"
            className="w-20"
            value={filters.ageMax}
            onChange={(e) => onFilterChange('ageMax', e.target.value)}
          />
        </div>
      </div>

      {/* Active chips */}
      {hasActive && (
        <div className="flex flex-wrap items-center gap-2 animate-fade-in">
          {activeChips.map(({ key, label }) => (
            <Badge
              key={key}
              variant="secondary"
              className="cursor-pointer gap-1 pr-1.5 hover:bg-destructive/10 hover:text-destructive transition-colors"
              onClick={() => onFilterChange(key, '')}
            >
              {label}
              <X className="h-3 w-3" />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={onClear} className="h-6 text-xs text-muted-foreground">
            Clear all
          </Button>
        </div>
      )}
    </div>
  )
}
