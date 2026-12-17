import { Text } from '@mantine/core'
import type { HTMLAttributes, ReactNode } from 'react'

export type FamilyEmptyStateProps = HTMLAttributes<HTMLDivElement> & { title: string; icon?: ReactNode; children?: ReactNode }
export function FamilyEmptyState({ title, icon, children, className, ...props }: FamilyEmptyStateProps) {
  return <div {...props} className={['family-empty', className].filter(Boolean).join(' ')}>
    {icon && <span className="family-empty-icon" aria-hidden="true">{icon}</span>}
    <Text fw={700} size="lg">{title}</Text>
    {children && <Text c="dimmed" mt={4}>{children}</Text>}
  </div>
}
