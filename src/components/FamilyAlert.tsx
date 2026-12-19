import { Alert } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyAlertProps = ComponentProps<typeof Alert> & { overflowVisible?: boolean }
export function FamilyAlert({ className, overflowVisible = true, ...props }: FamilyAlertProps) {
  return <Alert {...props} className={[overflowVisible && 'family-alert', className].filter(Boolean).join(' ')} />
}
