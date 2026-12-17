import { Select } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilySelectProps = ComponentProps<typeof Select>
export function FamilySelect({ className, ...props }: FamilySelectProps) {
  return <Select {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
