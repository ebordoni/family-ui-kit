import type { HTMLAttributes } from 'react'
export type FamilyDateTileProps = HTMLAttributes<HTMLDivElement> & { day: string | number; label: string }
export function FamilyDateTile({ day, label, className, ...props }: FamilyDateTileProps) {
  return <div {...props} className={['family-date-tile', className].filter(Boolean).join(' ')}><strong>{day}</strong><span>{label}</span></div>
}
