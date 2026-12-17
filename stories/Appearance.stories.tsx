import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyThemeControl, FamilyThemeSwitch } from '../src'

const meta = { title: 'Family UI/Appearance' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const ThemeControl: Story = { render: () => (
  <FamilyThemeControl darkLabel="Attiva tema scuro" lightLabel="Attiva tema chiaro" darkIcon={<span aria-hidden="true">◐</span>} lightIcon={<span aria-hidden="true">☀</span>} />
) }

export const ThemeSwitch: Story = { render: () => (
  <FamilyThemeSwitch label="Tema scuro" />
) }
