import { Users, CalendarDays, Building2, Users2 } from 'lucide-react'
import { Skeleton } from '@/components/ui/skeleton'
import { useUserStats } from '../hooks/useUsers'

function StatCard({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ElementType
  label: string
  value: React.ReactNode
  sub?: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </span>
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <Icon className="h-4 w-4 text-primary" />
        </div>
      </div>
      <div className="font-display text-2xl font-bold text-foreground">{value}</div>
      {sub && <div className="mt-1 text-xs text-muted-foreground">{sub}</div>}
    </div>
  )
}

function GenderBar({ male, female }: { male: number; female: number }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold text-foreground">{male}% / {female}%</div>
      <div className="mt-2 flex h-2 overflow-hidden rounded-full bg-muted">
        <div
          className="bg-blue-400 transition-all duration-700"
          style={{ width: `${male}%` }}
        />
        <div
          className="bg-pink-400 transition-all duration-700"
          style={{ width: `${female}%` }}
        />
      </div>
      <div className="mt-1.5 flex gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-blue-400" /> Male
        </span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-2 w-2 rounded-full bg-pink-400" /> Female
        </span>
      </div>
    </div>
  )
}

export function UserStats() {
  const { data, isLoading } = useUserStats()

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5">
            <Skeleton className="mb-3 h-4 w-24" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="mt-1 h-3 w-32" />
          </div>
        ))}
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 animate-fade-in">
      <StatCard
        icon={Users}
        label="Total Users"
        value={data.total.toLocaleString()}
        sub="Across all departments"
      />
      <StatCard
        icon={CalendarDays}
        label="Average Age"
        value={data.avgAge}
        sub="Years old"
      />
      <StatCard
        icon={Building2}
        label="Top Department"
        value={<span className="text-lg">{data.topDepartment}</span>}
        sub="Most members"
      />
      <div className="rounded-xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Gender Ratio
          </span>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
            <Users2 className="h-4 w-4 text-primary" />
          </div>
        </div>
        <GenderBar male={data.maleRatio} female={data.femaleRatio} />
      </div>
    </div>
  )
}
