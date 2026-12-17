import { Badge, type BadgeProps } from '@mantine/core'
import type { ComponentPropsWithoutRef } from 'react'

export type FamilyStatusTone = 'neutral' | 'orange' | 'mint' | 'violet' | 'yellow'
export type FamilyStatusBadgeProps = BadgeProps & ComponentPropsWithoutRef<'div'> & { tone?: FamilyStatusTone }
export function FamilyStatusBadge({ tone = 'neutral', className, ...props }: FamilyStatusBadgeProps) {
  return <Badge {...props} data-tone={tone} className={['family-status-badge', className].filter(Boolean).join(' ')} />
}
