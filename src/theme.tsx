import { createTheme, MantineProvider, Menu, Tabs, type CSSVariablesResolver, type MantineProviderProps } from '@mantine/core'

export const familyTheme = createTheme({
  primaryColor: 'brand', primaryShade: 6, black: '#17110b', defaultRadius: 'md',
  fontFamily: 'Outfit Variable, system-ui, sans-serif',
  headings: { fontFamily: 'Outfit Variable, system-ui, sans-serif' },
  colors: {
    brand: ['#fffbf4', '#fff0d9', '#ffe1b9', '#ffc48a', '#ffa654', '#fc902c', '#f07f13', '#ca6306', '#a34804', '#783403'],
    dark: ['#f3e9db', '#d2c5b4', '#bcae9b', '#a09383', '#8d7b69', '#69584a', '#4f4033', '#3a3027', '#221b15', '#14100c'],
  },
  components: {
    Button: { defaultProps: { size: 'md', autoContrast: true } },
    Modal: { defaultProps: { closeButtonProps: { 'aria-label': 'Chiudi finestra' } } },
    TextInput: { defaultProps: { size: 'md' } },
    Textarea: { defaultProps: { size: 'md' } },
    NumberInput: { defaultProps: { size: 'md' } },
    Select: { defaultProps: { size: 'md' } },
    PasswordInput: { defaultProps: { size: 'md', visibilityToggleButtonProps: { 'aria-label': 'Mostra o nascondi il valore' } } },
    Menu: Menu.extend({ classNames: { dropdown: 'family-menu-dropdown', item: 'family-menu-item' } }),
    Tabs: Tabs.extend({ classNames: { tab: 'family-tab' } }),
  },
})

export const familyCssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {},
  light: { '--mantine-color-brand-light-color': 'var(--mantine-color-brand-8)', '--mantine-color-dimmed': '#5a4f44', '--mantine-color-red-filled': 'var(--mantine-color-red-8)', '--mantine-color-red-filled-hover': 'var(--mantine-color-red-9)' },
  dark: {
    '--mantine-color-body': 'var(--family-paper)', '--mantine-color-default': 'var(--family-surface)',
    '--mantine-color-default-hover': 'var(--family-neutral)', '--mantine-color-default-color': 'var(--family-ink)',
    '--mantine-color-default-border': 'var(--family-frame)', '--mantine-color-dimmed': 'var(--family-muted)',
    '--mantine-color-anchor': 'var(--family-accent-text)', '--mantine-color-brand-light-color': 'var(--mantine-color-brand-3)',
    '--mantine-color-error': 'var(--family-danger)', '--mantine-color-red-filled': 'var(--mantine-color-red-8)', '--mantine-color-red-filled-hover': 'var(--mantine-color-red-9)',
  },
})

export type FamilyProviderProps = Omit<MantineProviderProps, 'theme' | 'cssVariablesResolver'>
export function FamilyProvider(props: FamilyProviderProps) {
  return <MantineProvider {...props} theme={familyTheme} cssVariablesResolver={familyCssVariablesResolver} />
}
