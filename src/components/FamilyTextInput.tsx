import { TextInput } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyTextInputProps = ComponentProps<typeof TextInput>
export function FamilyTextInput({ className, ...props }: FamilyTextInputProps) {
  return <TextInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
