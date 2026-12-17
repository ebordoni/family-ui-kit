import { Group } from '@mantine/core'
import type { ReactNode } from 'react'

export type FamilyHeaderProps = { title: string; subtitle?: string; logo?: ReactNode; href?: string; actions?: ReactNode; below?: ReactNode; tone?: 'orange' | 'yellow'; lead?: ReactNode }
export function FamilyHeader({ title, subtitle, logo, href = '/', actions, below, tone, lead }: FamilyHeaderProps) {
  return <header className="family-header" data-tone={tone}>
    <div className="family-page-width family-header-inner">
      {lead ?? <a className="family-brand" href={href}>{logo && <span className="family-brand-icon">{logo}</span>}<span><strong>{title}</strong>{subtitle && <small>{subtitle}</small>}</span></a>}
      <Group gap={8} wrap="nowrap" className="family-header-actions">{actions}</Group>
    </div>
    {below && <div className="family-page-width family-header-below">{below}</div>}
  </header>
}
