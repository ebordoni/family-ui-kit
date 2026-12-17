import { MonthPickerInput } from '@mantine/dates'
import type { ComponentProps } from 'react'

export type FamilyMonthPickerInputProps = ComponentProps<typeof MonthPickerInput>
export function FamilyMonthPickerInput({ className, ...props }: FamilyMonthPickerInputProps) {
  return <MonthPickerInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
