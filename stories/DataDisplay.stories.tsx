import { Text, Stack } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyCard, FamilyDateTile, FamilyInitials, FamilyStatusBadge } from '../src'

const meta = { title: 'Family UI/Data Display' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Card: Story = { render: () => (
  <FamilyCard><Text fw={800}>Prossimo appuntamento</Text><Text>Dettagli e azioni dell’applicazione.</Text></FamilyCard>
) }

export const StatusBadge: Story = { render: () => (
  <Stack><FamilyStatusBadge tone="orange">Disponibile</FamilyStatusBadge>
    <FamilyStatusBadge tone="mint">Confermato</FamilyStatusBadge>
    <FamilyStatusBadge tone="violet">Completo</FamilyStatusBadge></Stack>
) }

export const Initials: Story = { render: () => (
  <FamilyInitials name="Giulia Esempio" />
) }

export const DateTile: Story = { render: () => (
  <FamilyDateTile day={12} label="Gen" />
) }
