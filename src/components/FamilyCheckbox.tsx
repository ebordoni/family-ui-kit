import { Checkbox } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyCheckboxProps = ComponentProps<typeof Checkbox> & { familyBorder?: boolean }
export function FamilyCheckbox({ className, familyBorder = true, ...props }: FamilyCheckboxProps) {
  return <Checkbox {...props} className={[familyBorder && 'family-field', className].filter(Boolean).join(' ')} />
}
