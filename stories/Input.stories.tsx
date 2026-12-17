import type { Meta, StoryObj } from '@storybook/react-vite'
import { FamilyCheckbox, FamilyDatePickerInput, FamilyFileInput, FamilyFilterChip, FamilyFilterTile, FamilyMonthPickerInput, FamilyMultiSelect, FamilyNumberInput, FamilyPasswordInput, FamilySelect, FamilySwitch, FamilyTextInput, FamilyTextarea } from '../src'

const meta = { title: 'Family UI/Input' } satisfies Meta
export default meta
type Story = StoryObj<typeof meta>

export const TextInput: Story = { render: () => (
  <FamilyTextInput label="Nome" placeholder="Inserisci il nome" />
) }

export const PasswordInput: Story = { render: () => (
  <FamilyPasswordInput label="Password" />
) }

export const Textarea: Story = { render: () => (
  <FamilyTextarea label="Note" />
) }

export const NumberInput: Story = { render: () => (
  <FamilyNumberInput label="Quantità" defaultValue={1} />
) }

export const Select: Story = { render: () => (
  <FamilySelect label="Stato" data={['Aperto', 'Chiuso']} />
) }

export const MultiSelect: Story = { render: () => (
  <FamilyMultiSelect label="Categorie" data={['Casa', 'Famiglia']} />
) }

export const FileInput: Story = { render: () => (
  <FamilyFileInput label="Documento" />
) }

export const DatePickerInput: Story = { render: () => (
  <FamilyDatePickerInput label="Data" />
) }

export const MonthPickerInput: Story = { render: () => (
  <FamilyMonthPickerInput label="Mese" />
) }

export const Checkbox: Story = { render: () => (
  <FamilyCheckbox label="Confermo" />
) }

export const Switch: Story = { render: () => (
  <FamilySwitch label="Attivo" />
) }

export const FilterChip: Story = { render: () => (
  <FamilyFilterChip selected>Attivi</FamilyFilterChip>
) }

export const FilterTile: Story = { render: () => (
  <FamilyFilterTile value={3} selected={false}>Da fare</FamilyFilterTile>
) }
