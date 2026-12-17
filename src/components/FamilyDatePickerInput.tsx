import { DatePickerInput } from '@mantine/dates'
import type { ComponentProps } from 'react'

export type FamilyDatePickerInputProps = ComponentProps<typeof DatePickerInput>
export function FamilyDatePickerInput({ className, ...props }: FamilyDatePickerInputProps) {
  return <DatePickerInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
