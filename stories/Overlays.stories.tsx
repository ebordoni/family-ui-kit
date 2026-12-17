import { useState } from 'react'
import { Text } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyButton, FamilyDialog } from '../src'

const meta = { title: 'Family UI/Overlays' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function DialogExample() {
  const [opened, setOpened] = useState(false)
  return <><FamilyButton onClick={() => setOpened(true)}>Apri dettagli</FamilyButton><FamilyDialog opened={opened} onClose={() => setOpened(false)} title="Dettagli" closeLabel="Chiudi dettagli"><Text>Contenuto di esempio.</Text></FamilyDialog></>
}

export const Dialog: Story = { render: () => (
  <DialogExample />
) }
