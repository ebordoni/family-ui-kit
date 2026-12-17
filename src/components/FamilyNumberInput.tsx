import { NumberInput } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyNumberInputProps = ComponentProps<typeof NumberInput>
export function FamilyNumberInput({ className, ...props }: FamilyNumberInputProps) {
  return <NumberInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
