import { Alert } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyAlertProps = ComponentProps<typeof Alert>
export function FamilyAlert({ className, ...props }: FamilyAlertProps) {
  return <Alert {...props} className={['family-alert', className].filter(Boolean).join(' ')} />
}
