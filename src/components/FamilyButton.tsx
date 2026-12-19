import { Button, type ButtonProps } from '@mantine/core'
import type { ComponentPropsWithRef } from 'react'

export type FamilyButtonProps = ButtonProps & (
  | (ComponentPropsWithRef<'button'> & { component?: 'button' })
  | (ComponentPropsWithRef<'a'> & { component: 'a' })
)
export function FamilyButton(props: FamilyButtonProps) {
  const className = ['family-button', props.className].filter(Boolean).join(' ')
  if (props.component === 'a') return <Button {...props} className={className} />
  return <Button {...props} className={className} />
}
