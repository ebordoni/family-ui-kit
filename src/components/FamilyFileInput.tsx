import { FileInput } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyFileInputProps = ComponentProps<typeof FileInput>
export function FamilyFileInput({ className, ...props }: FamilyFileInputProps) {
  return <FileInput {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
