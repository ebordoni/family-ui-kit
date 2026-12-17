import { useState } from 'react'
import { Stack, Text } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyButton, FamilyCard, FamilyDialog } from '../src'

const meta = { title: 'Family UI/Primi componenti', parameters: { docs: { description: { component: 'Componenti iniziali ispirati alla grafica di Turni Circolo NOI.' } } } } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const Pulsante: Story = { render: () => <Stack align="start"><FamilyButton>Conferma</FamilyButton><FamilyButton variant="default">Annulla</FamilyButton><FamilyButton disabled>Non disponibile</FamilyButton></Stack> }
export const Card: Story = { render: () => <FamilyCard><Text fw={800}>Prossimo appuntamento</Text><Text>Dettagli e azioni dell’applicazione.</Text></FamilyCard> }
function DialogExample() {
  const [opened, setOpened] = useState(false)
  return <><FamilyButton onClick={() => setOpened(true)}>Apri dettagli</FamilyButton><FamilyDialog opened={opened} onClose={() => setOpened(false)} title="Dettagli" closeLabel="Chiudi dettagli"><Text>Contenuto di esempio.</Text></FamilyDialog></>
}
export const Dialogo: Story = { render: () => <DialogExample /> }
