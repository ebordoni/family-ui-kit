import { Switch } from '@mantine/core'
import type { ComponentProps } from 'react'

export type FamilySwitchProps = ComponentProps<typeof Switch>
export function FamilySwitch({ className, ...props }: FamilySwitchProps) {
  return <Switch {...props} className={['family-field', className].filter(Boolean).join(' ')} />
}
