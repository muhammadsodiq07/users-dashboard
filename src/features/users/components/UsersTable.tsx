import { memo, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ExternalLink, MapPin, Pencil, Trash2 } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { UserFormModal } from './UserFormModal'
import { DeleteConfirmDialog } from './DeleteConfirmDialog'
import type { User, UserFilters } from '../types'
import { getFullName, getDepartmentColor } from '../utils'

interface Props {
  users: User[]
  isLoading: boolean
  filters: UserFilters
}

function TableSkeleton() {
  return (
    <>
      {Array.from({ length: 10 }).map((_, i) => (
        <tr key={i} className="border-b border-border">
          <td className="p-3">
            <div className="flex items-center gap-3">
              <Skeleton className="h-9 w-9 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-36" />
              </div>
            </div>
          </td>
          <td className="p-3"><Skeleton className="h-3.5 w-20" /></td>
          <td className="p-3"><Skeleton className="h-3.5 w-8" /></td>
          <td className="p-3"><Skeleton className="h-5 w-24 rounded-full" /></td>
          <td className="p-3"><Skeleton className="h-5 w-16 rounded-full" /></td>
          <td className="p-3"><Skeleton className="h-3.5 w-20" /></td>
          <td className="p-3"><Skeleton className="h-8 w-16 rounded-lg" /></td>
        </tr>
      ))}
    </>
  )
}

const UserRow = memo(function UserRow({
  user,
  onNavigate,
  onEdit,
  onDelete,
}: {
  user: User
  onNavigate: (id: number) => void
  onEdit: (user: User) => void
  onDelete: (user: User) => void
}) {
  const initials = `${user.firstName[0]}${user.lastName[0]}`
  return (
    <tr
      className="border-b border-border transition-colors hover:bg-secondary/40 cursor-pointer group"
      onClick={() => onNavigate(user.id)}
    >
      <td className="p-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-9 w-9 ring-2 ring-border">
            <AvatarImage src={user.image} alt={getFullName(user)} />
            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium text-sm text-foreground">{getFullName(user)}</div>
            <div className="text-xs text-muted-foreground">{user.email}</div>
          </div>
        </div>
      </td>
      <td className="p-3 text-sm text-muted-foreground hidden md:table-cell">
        {user.phone}
      </td>
      <td className="p-3 text-sm text-center">
        <span className="font-mono text-muted-foreground">{user.age}</span>
      </td>
      <td className="p-3 hidden lg:table-cell">
        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getDepartmentColor(user.company.department)}`}>
          {user.company.department}
        </span>
      </td>
      <td className="p-3 hidden lg:table-cell">
        <Badge variant="outline" className="text-xs font-normal">
          {user.company.title}
        </Badge>
      </td>
      <td className="p-3 hidden xl:table-cell">
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3 flex-shrink-0" />
          {user.address.city}
        </span>
      </td>
      {/* Actions */}
      <td className="p-3" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-foreground"
            onClick={() => onNavigate(user.id)}
            aria-label="View"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-primary"
            onClick={() => onEdit(user)}
            aria-label="Edit"
          >
            <Pencil className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 text-muted-foreground hover:text-destructive"
            onClick={() => onDelete(user)}
            aria-label="Delete"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      </td>
    </tr>
  )
})

function EmptyState({ hasFilters }: { hasFilters: boolean }) {
  return (
    <tr>
      <td colSpan={7}>
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h3 className="font-display font-semibold text-lg text-foreground mb-1">
            {hasFilters ? 'No users found' : 'No users yet'}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs">
            {hasFilters
              ? "Try adjusting your search or filters to find what you're looking for."
              : 'Users will appear here once they are added.'}
          </p>
        </div>
      </td>
    </tr>
  )
}

export function UsersTable({ users, isLoading, filters }: Props) {
  const navigate = useNavigate()
  const hasFilters = !!(filters.q || filters.department || filters.gender || filters.ageMin || filters.ageMax)

  const [editUser, setEditUser] = useState<User | null>(null)
  const [deleteUser, setDeleteUser] = useState<User | null>(null)

  const filteredUsers = useMemo(() => {
    let result = users
    if (filters.department) {
      result = result.filter((u) => u.company.department === filters.department)
    }
    if (filters.gender) {
      result = result.filter((u) => u.gender === filters.gender)
    }
    if (filters.ageMin) {
      result = result.filter((u) => u.age >= Number(filters.ageMin))
    }
    if (filters.ageMax) {
      result = result.filter((u) => u.age <= Number(filters.ageMax))
    }
    return result
  }, [users, filters.department, filters.gender, filters.ageMin, filters.ageMax])

  return (
    <>
      <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm scrollbar-thin">
        <table className="w-full text-sm">
          <thead className="sticky top-0 z-10 bg-card/95 backdrop-blur border-b border-border">
            <tr>
              <th className="p-3 text-left font-medium text-xs uppercase tracking-wider text-muted-foreground">User</th>
              <th className="p-3 text-left font-medium text-xs uppercase tracking-wider text-muted-foreground hidden md:table-cell">Phone</th>
              <th className="p-3 text-center font-medium text-xs uppercase tracking-wider text-muted-foreground">Age</th>
              <th className="p-3 text-left font-medium text-xs uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Department</th>
              <th className="p-3 text-left font-medium text-xs uppercase tracking-wider text-muted-foreground hidden lg:table-cell">Role</th>
              <th className="p-3 text-left font-medium text-xs uppercase tracking-wider text-muted-foreground hidden xl:table-cell">City</th>
              <th className="p-3 w-28" />
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <TableSkeleton />
            ) : filteredUsers.length === 0 ? (
              <EmptyState hasFilters={hasFilters} />
            ) : (
              filteredUsers.map((user) => (
                <UserRow
                  key={user.id}
                  user={user}
                  onNavigate={(id) => navigate(`/users/${id}`)}
                  onEdit={setEditUser}
                  onDelete={setDeleteUser}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Edit modal */}
      <UserFormModal
        mode="edit"
        user={editUser ?? undefined}
        open={!!editUser}
        onClose={() => setEditUser(null)}
      />

      {/* Delete dialog */}
      <DeleteConfirmDialog
        user={deleteUser}
        open={!!deleteUser}
        onClose={() => setDeleteUser(null)}
      />
    </>
  )
}
