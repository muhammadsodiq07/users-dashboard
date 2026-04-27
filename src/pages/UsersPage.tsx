import { useState } from 'react'
import { Plus, AlertCircle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UserStats } from '@/features/users/components/UserStats'
import { UserFilters } from '@/features/users/components/UserFilters'
import { UsersTable } from '@/features/users/components/UsersTable'
import { Pagination } from '@/features/users/components/Pagination'
import { UserFormModal } from '@/features/users/components/UserFormModal'
import { useUserFilters } from '@/features/users/hooks/useUserFilters'
import { useUsers } from '@/features/users/hooks/useUsers'

export function UsersPage() {
  const { filters, setFilter, setLimit, clearFilters, hasActiveFilters, skip } = useUserFilters()
  const { data, isLoading, isError, refetch } = useUsers(filters, skip)
  const [showAddModal, setShowAddModal] = useState(false)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">Users</h1>
          <p className="text-muted-foreground mt-1">Manage and explore your user directory</p>
        </div>
        <Button onClick={() => setShowAddModal(true)} className="gap-2 flex-shrink-0">
          <Plus className="h-4 w-4" />
          Add User
        </Button>
      </div>

      {/* Stats */}
      <UserStats />

      {/* Filters */}
      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
        <UserFilters
          filters={filters}
          onFilterChange={setFilter}
          onClear={clearFilters}
          hasActive={hasActiveFilters}
        />
      </div>

      {/* Error state */}
      {isError && (
        <div className="flex flex-col items-center justify-center py-16 gap-4 rounded-xl border border-destructive/30 bg-destructive/5">
          <AlertCircle className="h-10 w-10 text-destructive" />
          <div className="text-center">
            <p className="font-medium text-foreground">Failed to load users</p>
            <p className="text-sm text-muted-foreground mt-1">Check your connection and try again</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => refetch()} className="gap-2">
            <RefreshCw className="h-4 w-4" />
            Retry
          </Button>
        </div>
      )}

      {/* Table */}
      {!isError && (
        <>
          <UsersTable
            users={data?.users ?? []}
            isLoading={isLoading}
            filters={filters}
          />
          <Pagination
            total={data?.total ?? 0}
            filters={filters}
            onFilterChange={setFilter}
            onLimitChange={setLimit}
          />
        </>
      )}

      {/* Add user modal */}
      <UserFormModal
        mode="create"
        open={showAddModal}
        onClose={() => setShowAddModal(false)}
      />
    </div>
  )
}
