import { Stack } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyActionIcon, FamilyButton, FamilyOption } from '../src'

const meta = { title: 'Family UI/Actions' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Button: Story = { render: () => (
  <Stack align="start"><FamilyButton>Conferma</FamilyButton>
    <FamilyButton variant="default">Annulla</FamilyButton>
    <FamilyButton disabled>Non disponibile</FamilyButton></Stack>
) }

export const ActionIcon: Story = { render: () => (
  <FamilyActionIcon aria-label="Aggiungi">+</FamilyActionIcon>
) }

export const Option: Story = { render: () => (
  <FamilyOption onClick={() => {}}>Profilo</FamilyOption>
) }
