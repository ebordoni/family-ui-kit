import type { ButtonHTMLAttributes, ReactNode } from 'react'
export type FamilyFilterTileProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-pressed'> & { selected: boolean; value: ReactNode }
export function FamilyFilterTile({ selected, value, children, className, type = 'button', ...props }: FamilyFilterTileProps) {
  return <button {...props} type={type} aria-pressed={selected} className={['family-filter-tile', className].filter(Boolean).join(' ')}><strong>{value}</strong>{' '}{children}</button>
}
