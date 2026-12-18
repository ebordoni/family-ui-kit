import type { HTMLAttributes } from 'react'

export type FamilyInitialsProps = HTMLAttributes<HTMLSpanElement> & { name: string; large?: boolean; locale?: string }
export function FamilyInitials({ name, large, locale, className, ...props }: FamilyInitialsProps) {
  const initials = name.trim().split(/\s+/u).slice(0, 2).map((part) => Array.from(part)[0] ?? '').join('').toLocaleUpperCase(locale)
  return <span {...props} aria-hidden="true" data-large={large || undefined} className={['family-initials', className].filter(Boolean).join(' ')}>{initials}</span>
}
