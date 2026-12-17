import { Checkbox } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyCheckboxProps = ComponentProps<typeof Checkbox>
export function FamilyCheckbox({ className, ...props }: FamilyCheckboxProps) {
  return <Checkbox {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
