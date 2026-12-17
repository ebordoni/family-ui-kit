import { TimePicker, type TimePickerProps } from '@mantine/dates'
import { Clock } from 'lucide-react'

export type FamilyTimePickerProps = TimePickerProps

export function FamilyTimePicker({ className, ...props }: FamilyTimePickerProps) {
  return <TimePicker
    withDropdown
    hoursInputLabel="Ore"
    minutesInputLabel="Minuti"
    secondsInputLabel="Secondi"
    rightSection={<Clock size={18} aria-hidden="true" />}
    rightSectionPointerEvents={props.rightSection || props.clearable ? undefined : 'none'}
    {...props}
    className={['family-field', className].filter(Boolean).join(' ')}
  />
}
