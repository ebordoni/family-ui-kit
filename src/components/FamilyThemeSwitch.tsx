import { Switch, useComputedColorScheme, useMantineColorScheme } from '@mantine/core'

export type FamilyThemeSwitchProps = { label: string }
export function FamilyThemeSwitch({ label }: FamilyThemeSwitchProps) {
  const { setColorScheme } = useMantineColorScheme()
  const scheme = useComputedColorScheme('light')
  return <Switch label={label} className="family-switch" checked={scheme === 'dark'} onChange={(event) => setColorScheme(event.currentTarget.checked ? 'dark' : 'light')} />
}
