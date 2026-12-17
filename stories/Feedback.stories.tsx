import { Stack } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyAlert, FamilyEmptyState, FamilyProgress, FamilyState } from '../src'

const meta = { title: 'Family UI/Feedback' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Alert: Story = { render: () => (
  <FamilyAlert title="Avviso">Contenuto dell’avviso.</FamilyAlert>
) }

export const EmptyState: Story = { render: () => (
  <FamilyEmptyState title="Nessun elemento" icon={<span>✦</span>}>Aggiungi un elemento per iniziare.</FamilyEmptyState>
) }

export const State: Story = { render: () => (
  <Stack><FamilyState loading loadingLabel="Caricamento…" />
    <FamilyState loadingLabel="Caricamento…" error="Si è verificato un problema" retryLabel="Riprova" onRetry={() => {}} /></Stack>
) }

export const Progress: Story = { render: () => (
  <FamilyProgress value={65} />
) }
