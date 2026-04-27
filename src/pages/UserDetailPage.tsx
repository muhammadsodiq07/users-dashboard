import { useParams, useNavigate, useLocation } from 'react-router-dom'
import { ArrowLeft, AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { UserCard } from '@/features/users/components/UserCard'
import { useUser } from '@/features/users/hooks/useUser'

function DetailSkeleton() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <Skeleton className="h-20 w-20 rounded-full" />
          <div className="space-y-2 flex-1">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-32" />
            <div className="flex gap-2 mt-2">
              <Skeleton className="h-5 w-24 rounded-full" />
              <Skeleton className="h-5 w-20 rounded-full" />
            </div>
          </div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-card p-5">
            <Skeleton className="h-4 w-20 mb-4" />
            <div className="space-y-3">
              <Skeleton className="h-10 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function UserDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const location = useLocation()
  const userId = Number(id)

  const { data: user, isLoading, isError, refetch } = useUser(userId)

  const handleBack = () => {
    // Preserve search params from the list page
    const fromSearch = location.state?.fromSearch as string | undefined
    navigate(fromSearch ? `/users?${fromSearch}` : '/users')
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Back button */}
      <Button variant="ghost" size="sm" onClick={handleBack} className="gap-2 -ml-2">
        <ArrowLeft className="h-4 w-4" />
        Back to users
      </Button>

      {isLoading && <DetailSkeleton />}

      {isError && (
        <div className="flex flex-col items-center justify-center py-20 gap-4 rounded-xl border border-destructive/30 bg-destructive/5">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <div className="text-center">
            <p className="font-medium text-foreground">User not found</p>
            <p className="text-sm text-muted-foreground mt-1">This user may not exist or couldn't be loaded.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      )}

      {user && <UserCard user={user} />}
    </div>
  )
}
