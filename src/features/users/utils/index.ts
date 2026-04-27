import type { User } from '../types'

export function getFullName(user: User): string {
  return `${user.firstName} ${user.lastName}`
}

export function formatHeight(cm: number): string {
  const feet = Math.floor(cm / 30.48)
  const inches = Math.round((cm / 30.48 - feet) * 12)
  return `${cm} cm (${feet}'${inches}")`
}

export function formatWeight(kg: number): string {
  const lbs = Math.round(kg * 2.20462)
  return `${kg} kg (${lbs} lbs)`
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function getDepartmentColor(dept: string): string {
  const colors: Record<string, string> = {
    Engineering: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    Marketing: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
    Sales: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    Support: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
    Research: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400',
    'Human Resources': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    Accounting: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
    Legal: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    'Product Management': 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
    Training: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
    Services: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
    Business: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  }
  return colors[dept] ?? 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400'
}

export function computeStats(users: User[]) {
  if (!users.length) return null

  const avgAge = Math.round(users.reduce((s, u) => s + u.age, 0) / users.length)
  const males = users.filter((u) => u.gender === 'male').length
  const females = users.filter((u) => u.gender === 'female').length

  const deptCount: Record<string, number> = {}
  users.forEach((u) => {
    const dept = u.company?.department ?? 'Unknown'
    deptCount[dept] = (deptCount[dept] ?? 0) + 1
  })
  const topDept = Object.entries(deptCount).sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—'

  return {
    total: users.length,
    avgAge,
    maleRatio: Math.round((males / users.length) * 100),
    femaleRatio: Math.round((females / users.length) * 100),
    topDepartment: topDept,
  }
}
