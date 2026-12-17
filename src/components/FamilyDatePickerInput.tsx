import { DatePickerInput } from '@mantine/dates'
import { CalendarDays } from 'lucide-react'
import type { ComponentProps } from 'react'

export type FamilyDatePickerInputProps = ComponentProps<typeof DatePickerInput>
export function FamilyDatePickerInput({ className, ...props }: FamilyDatePickerInputProps) {
  return <DatePickerInput
    rightSection={<CalendarDays size={18} aria-hidden="true" />}
    rightSectionPointerEvents={props.rightSection || props.clearable ? undefined : 'none'}
    {...props}
    className={['family-field', className].filter(Boolean).join(' ')}
  />
}
