import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyActionIcon, FamilyBottomNavigation, FamilyButton, FamilyHeader, FamilyMenu, FamilyMonthNav, FamilyPagination, FamilyTabs } from '../src'

const meta = { title: 'Family UI/Navigation' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const Header: Story = { render: () => (
  <FamilyHeader title="Family App" subtitle="La tua applicazione" logo={<span aria-hidden="true">✦</span>} tone="orange" actions={<FamilyActionIcon aria-label="Menu">☰</FamilyActionIcon>} />
) }

export const Menu: Story = { render: () => (
  <FamilyMenu><FamilyMenu.Target><FamilyButton>Azioni</FamilyButton></FamilyMenu.Target><FamilyMenu.Dropdown><FamilyMenu.Item>Dettagli</FamilyMenu.Item></FamilyMenu.Dropdown></FamilyMenu>
) }

export const Tabs: Story = { render: () => (
  <FamilyTabs defaultValue="uno"><FamilyTabs.List><FamilyTabs.Tab value="uno">Prima</FamilyTabs.Tab><FamilyTabs.Tab value="due">Seconda</FamilyTabs.Tab></FamilyTabs.List><FamilyTabs.Panel value="uno">Contenuto</FamilyTabs.Panel><FamilyTabs.Panel value="due">Altro contenuto</FamilyTabs.Panel></FamilyTabs>
) }

export const Pagination: Story = { render: () => (
  <FamilyPagination total={4} defaultValue={1} />
) }

export const MonthNav: Story = { render: () => (
  <FamilyMonthNav label="Gennaio 2027" previousLabel="Mese precedente" nextLabel="Mese successivo" previousIcon={<span aria-hidden="true">‹</span>} nextIcon={<span aria-hidden="true">›</span>} onPrevious={() => {}} onNext={() => {}} />
) }

function NavigationExample() {
  const [selected, setSelected] = useState('home')
  return <FamilyBottomNavigation label="Navigazione" value={selected} onChange={setSelected} items={[{ value: 'home', label: 'Home', icon: '⌂' }, { value: 'calendar', label: 'Calendario', icon: '▦' }, { value: 'profile', label: 'Profilo', icon: '●' }]} />
}

export const BottomNavigation: Story = { render: () => (
  <NavigationExample />
) }
