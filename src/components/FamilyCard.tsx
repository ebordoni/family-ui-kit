import { Paper, type PaperProps } from '@mantine/core'
import type { ComponentPropsWithoutRef } from 'react'

export type FamilyCardProps = PaperProps & ComponentPropsWithoutRef<'div'>
export function FamilyCard({ className, ...props }: FamilyCardProps) {
  return <Paper {...props} className={['family-card', className].filter(Boolean).join(' ')} />
}
