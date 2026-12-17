import { MultiSelect } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyMultiSelectProps = ComponentProps<typeof MultiSelect>
export function FamilyMultiSelect({ className, ...props }: FamilyMultiSelectProps) {
  return <MultiSelect {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
