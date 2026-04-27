import { memo } from 'react'
import {
  Mail, Phone, MapPin, Building2, Calendar, Droplets,
  Ruler, Weight, Eye, User2,
} from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import type { User } from '../types'
import { getDepartmentColor, formatHeight, formatWeight, formatDate } from '../utils'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
        {title}
      </h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-secondary">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div>
        <div className="text-xs text-muted-foreground">{label}</div>
        <div className="text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  )
}

export const UserCard = memo(function UserCard({ user }: { user: User }) {
  const fullName = `${user.firstName} ${user.lastName}`
  const initials = `${user.firstName[0]}${user.lastName[0]}`

  return (
    <div className="space-y-4 animate-slide-up">
      {/* Hero card */}
      <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <Avatar className="h-20 w-20 ring-4 ring-primary/20">
            <AvatarImage src={user.image} alt={fullName} />
            <AvatarFallback className="text-xl font-display font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="font-display text-2xl font-bold text-foreground">{fullName}</h2>
            <p className="text-muted-foreground">@{user.username}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getDepartmentColor(user.company.department)}`}>
                {user.company.department}
              </span>
              <Badge variant="outline" className="text-xs">{user.company.title}</Badge>
              <Badge variant="secondary" className="text-xs capitalize">{user.gender}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Contact */}
        <Section title="Contact">
          <InfoRow icon={Mail} label="Email" value={user.email} />
          <InfoRow icon={Phone} label="Phone" value={user.phone} />
        </Section>

        {/* Personal */}
        <Section title="Personal">
          <InfoRow icon={User2} label="Age" value={`${user.age} years old`} />
          <InfoRow icon={Calendar} label="Born" value={formatDate(user.birthDate)} />
          <InfoRow icon={Droplets} label="Blood type" value={user.bloodGroup} />
          <InfoRow icon={Eye} label="Eye color" value={user.eyeColor} />
        </Section>

        {/* Physical */}
        <Section title="Physical">
          <InfoRow icon={Ruler} label="Height" value={formatHeight(user.height)} />
          <InfoRow icon={Weight} label="Weight" value={formatWeight(user.weight)} />
          <InfoRow icon={User2} label="Hair" value={`${user.hair.color} ${user.hair.type}`} />
        </Section>

        {/* Address */}
        <Section title="Address">
          <InfoRow
            icon={MapPin}
            label="Location"
            value={`${user.address.address}, ${user.address.city}, ${user.address.state} ${user.address.postalCode}`}
          />
          <InfoRow icon={MapPin} label="Country" value={user.address.country} />
        </Section>

        {/* Company */}
        <Section title="Company">
          <InfoRow icon={Building2} label="Company" value={user.company.name} />
          <InfoRow icon={Building2} label="Department" value={user.company.department} />
          <InfoRow icon={User2} label="Title" value={user.company.title} />
        </Section>
      </div>
    </div>
  )
})
