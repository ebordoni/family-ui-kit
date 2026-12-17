import { useState } from 'react'
import { Stack, Text } from '@mantine/core'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyMonthCalendar, FamilyMonthNav } from '../src'

const meta = { title: 'Family UI/Dates' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

function CalendarExample() {
  const [selected, setSelected] = useState('2027-01-12')
  return <Stack maw={440}><FamilyMonthNav label="Gennaio 2027" previousLabel="Mese precedente" nextLabel="Mese successivo" previousIcon={<span aria-hidden="true">‹</span>} nextIcon={<span aria-hidden="true">›</span>} onPrevious={() => {}} onNext={() => {}} /><FamilyMonthCalendar month="2027-01" label="Giorni di gennaio 2027" weekdays={['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom']} days={[{ date: '2027-01-12', label: 'Evento disponibile', tone: 'orange', marker: '•' }, { date: '2027-01-18', label: 'Confermato', tone: 'mint', marker: '✓' }]} selectedDate={selected} today="2027-01-10" onSelect={setSelected} /><Text>Data selezionata: {selected}</Text></Stack>
}

export const MonthCalendar: Story = { render: () => (
  <CalendarExample />
) }
