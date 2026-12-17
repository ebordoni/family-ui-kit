import { PasswordInput } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyPasswordInputProps = ComponentProps<typeof PasswordInput>
export function FamilyPasswordInput({ className, ...props }: FamilyPasswordInputProps) {
  return <PasswordInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
