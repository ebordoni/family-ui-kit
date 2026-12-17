import { ActionIcon, type ActionIconProps } from '@mantine/core'
import type { ComponentPropsWithoutRef } from 'react'

export type FamilyActionIconProps = ActionIconProps & ComponentPropsWithoutRef<'button'> & { 'aria-label': string }
export function FamilyActionIcon({ className, ...props }: FamilyActionIconProps) {
  return <ActionIcon {...props} className={['family-action-icon', className].filter(Boolean).join(' ')} />
}
