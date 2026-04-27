import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X, Loader2 } from 'lucide-react'
import * as Dialog from '@radix-ui/react-dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useCreateUser, useUpdateUser } from '../hooks/useUserMutations'
import type { User } from '../types'

// ─── Zod Schemas ────────────────────────────────────────────────────────────

const baseSchema = z.object({
  firstName: z.string().min(1, 'Required'),
  lastName: z.string().min(1, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(7, 'Invalid phone'),
  age: z.coerce.number().int().min(18, 'Must be 18+').max(100, 'Max 100'),
  gender: z.enum(['male', 'female'], { error: 'Required' }),
  department: z.string().optional(),
  role: z.string().optional(),
})

const createSchema = baseSchema.extend({
  username: z.string().min(3, 'Min 3 characters'),
  password: z.string().min(6, 'Min 6 characters'),
})

const editSchema = baseSchema

type CreateFormData = z.infer<typeof createSchema>

// ─── Props ───────────────────────────────────────────────────────────────────

interface Props {
  mode: 'create' | 'edit'
  user?: User
  open: boolean
  onClose: () => void
}

// ─── Field component ─────────────────────────────────────────────────────────

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-foreground">{label}</label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  )
}

// ─── Component ───────────────────────────────────────────────────────────────

export function UserFormModal({ mode, user, open, onClose }: Props) {
  const isEdit = mode === 'edit'

  const { mutate: createMutate, isPending: isCreating } = useCreateUser(onClose)
  const { mutate: updateMutate, isPending: isUpdating } = useUpdateUser(onClose)
  const isPending = isCreating || isUpdating

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateFormData>({
    resolver: zodResolver(isEdit ? editSchema : createSchema) as never,
    defaultValues: user
      ? {
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          age: user.age,
          gender: user.gender,
          department: user.company?.department ?? '',
          role: user.company?.title ?? '',
        }
      : {},
  })

  // Reset when user changes (switching rows)
  useEffect(() => {
    if (open) {
      reset(
        user
          ? {
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              phone: user.phone,
              age: user.age,
              gender: user.gender,
              department: user.company?.department ?? '',
              role: user.company?.title ?? '',
            }
          : {}
      )
    }
  }, [open, user, reset])

  const onSubmit = (data: CreateFormData) => {
    if (isEdit && user) {
      updateMutate({ id: user.id, dto: data })
    } else {
      createMutate(data)
    }
  }

  const err = errors as Partial<Record<keyof CreateFormData, { message?: string }>>

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 max-h-[90vh] overflow-y-auto scrollbar-thin">
          {/* Header */}
          <div className="flex items-center justify-between mb-5">
            <div>
              <Dialog.Title className="font-display text-lg font-bold text-foreground">
                {isEdit ? 'Edit User' : 'Add New User'}
              </Dialog.Title>
              <Dialog.Description className="text-sm text-muted-foreground mt-0.5">
                {isEdit ? `Editing ${user?.firstName} ${user?.lastName}` : 'Fill in the details to create a new user'}
              </Dialog.Description>
            </div>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <X className="h-4 w-4" />
              </Button>
            </Dialog.Close>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="First Name *" error={err.firstName?.message}>
                <Input placeholder="Jane" {...register('firstName')} />
              </Field>
              <Field label="Last Name *" error={err.lastName?.message}>
                <Input placeholder="Doe" {...register('lastName')} />
              </Field>
            </div>

            <Field label="Email *" error={err.email?.message}>
              <Input type="email" placeholder="jane@example.com" {...register('email')} />
            </Field>

            <Field label="Phone *" error={err.phone?.message}>
              <Input placeholder="+1 (555) 000-0000" {...register('phone')} />
            </Field>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Age *" error={err.age?.message}>
                <Input type="number" min={18} max={100} placeholder="25" {...register('age')} />
              </Field>
              <Field label="Gender *" error={err.gender?.message}>
                <select
                  {...register('gender')}
                  className="flex h-9 w-full rounded-lg border border-border bg-background px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select…</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Department" error={err.department?.message}>
                <Input placeholder="Engineering" {...register('department')} />
              </Field>
              <Field label="Role" error={err.role?.message}>
                <Input placeholder="Software Engineer" {...register('role')} />
              </Field>
            </div>

            {/* Create-only fields */}
            {!isEdit && (
              <>
                <div className="border-t border-border pt-4">
                  <p className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wide">Credentials</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Username *" error={err.username?.message}>
                      <Input placeholder="janedoe" {...register('username')} />
                    </Field>
                    <Field label="Password *" error={err.password?.message}>
                      <Input type="password" placeholder="Min 6 chars" {...register('password')} />
                    </Field>
                  </div>
                </div>
              </>
            )}

            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2 border-t border-border mt-2">
              <Button type="button" variant="outline" onClick={onClose} disabled={isPending}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending} className="gap-2">
                {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
                {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create user'}
              </Button>
            </div>
          </form>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
