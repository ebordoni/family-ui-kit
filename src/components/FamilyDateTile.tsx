import type { HTMLAttributes } from 'react'
export type FamilyDateTileProps = HTMLAttributes<HTMLDivElement> & { day: string | number; label: string; weekday?: string }
export function FamilyDateTile({ day, label, weekday, className, ...props }: FamilyDateTileProps) {
  return <div {...props} className={['family-date-tile', className].filter(Boolean).join(' ')}>{weekday && <span>{weekday}</span>}<strong>{day}</strong><span>{label}</span></div>
}
