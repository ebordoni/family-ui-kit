import { MonthPickerInput } from '@mantine/dates'
import { CalendarDays } from 'lucide-react'
import type { ComponentProps } from 'react'

export type FamilyMonthPickerInputProps = ComponentProps<typeof MonthPickerInput>
export function FamilyMonthPickerInput({ className, ...props }: FamilyMonthPickerInputProps) {
  return <MonthPickerInput
    rightSection={<CalendarDays size={18} aria-hidden="true" />}
    rightSectionPointerEvents={props.rightSection || props.clearable ? undefined : 'none'}
    {...props}
    className={['family-field', className].filter(Boolean).join(' ')}
  />
}
