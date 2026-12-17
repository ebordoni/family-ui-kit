import { Button, type ButtonProps } from '@mantine/core'
import type { ComponentPropsWithoutRef } from 'react'

export type FamilyButtonProps = ButtonProps & ComponentPropsWithoutRef<'button'>
export function FamilyButton({ className, ...props }: FamilyButtonProps) {
  return <Button {...props} className={['family-button', className].filter(Boolean).join(' ')} />
}
