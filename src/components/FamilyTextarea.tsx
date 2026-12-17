import { Textarea } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyTextareaProps = ComponentProps<typeof Textarea>
export function FamilyTextarea({ className, ...props }: FamilyTextareaProps) {
  return <Textarea {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
