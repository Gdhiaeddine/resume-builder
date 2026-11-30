import { ResumeData } from '@/lib/types'

export function formatDate(dateStr: string): string {
  if (!dateStr) return ''
  const [year, month] = dateStr.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  return `${months[parseInt(month) - 1]} ${year}`
}

export function formatDateRange(start: string, end: string, currentlyWorking?: boolean): string {
  if (!start) return ''
  const s = formatDate(start)
  const e = currentlyWorking ? 'Present' : formatDate(end)
  return `${s} — ${e}`
}

export function hasContent(items: unknown[]): boolean {
  return items.length > 0
}

export function getInitials(firstName: string, lastName: string): string {
  return `${firstName?.[0] || ''}${lastName?.[0] || ''}`.toUpperCase()
}
