import { Menu, useMantineColorScheme, useComputedColorScheme } from '@mantine/core'
import type { ReactNode } from 'react'
import { FamilyActionIcon } from './FamilyActionIcon'

export type FamilyThemeControlProps = { darkLabel: string; lightLabel: string; darkIcon: ReactNode; lightIcon: ReactNode; inMenu?: boolean }
export function FamilyThemeControl({ darkLabel, lightLabel, darkIcon, lightIcon, inMenu }: FamilyThemeControlProps) {
  const { setColorScheme } = useMantineColorScheme()
  const scheme = useComputedColorScheme('light')
  const dark = scheme === 'dark'
  const label = dark ? lightLabel : darkLabel
  const toggle = () => setColorScheme(dark ? 'light' : 'dark')
  const icon = dark ? lightIcon : darkIcon
  if (inMenu) return <Menu.Item leftSection={icon} onClick={toggle}>{label}</Menu.Item>
  return <FamilyActionIcon variant="default" aria-label={label} aria-pressed={dark} title={label} onClick={toggle}>{icon}</FamilyActionIcon>
}
