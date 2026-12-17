import { Progress } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilyProgressProps = ComponentProps<typeof Progress>
export function FamilyProgress({ className, ...props }: FamilyProgressProps) {
  return <Progress {...props} className={['family-progress', className].filter(Boolean).join(' ')} />
}
