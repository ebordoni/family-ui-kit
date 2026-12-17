import type { ReactNode } from 'react'

export type FamilyNavigationItem = { value: string; label: string; icon: ReactNode; disabled?: boolean }
export type FamilyBottomNavigationProps = { label: string; items: readonly FamilyNavigationItem[]; value: string; onChange: (value: string) => void; action?: ReactNode }
export function FamilyBottomNavigation({ label, items, value, onChange, action }: FamilyBottomNavigationProps) {
  return <div className="family-bottom-navigation-shell"><nav className="family-bottom-navigation" aria-label={label}>
    {items.map((item) => <button key={item.value} type="button" className="family-bottom-navigation-item" disabled={item.disabled}
      aria-label={item.label} aria-current={item.value === value ? 'page' : undefined} onClick={() => onChange(item.value)}>
      <span aria-hidden="true">{item.icon}</span><span className="family-bottom-navigation-label">{item.label}</span>
    </button>)}
  </nav>{action}</div>
}
