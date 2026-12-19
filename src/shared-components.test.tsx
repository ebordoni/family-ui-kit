import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FamilyActionIcon, FamilyBottomNavigation, FamilyCheckbox, FamilyDateTile, FamilyEmptyState, FamilyFilterChip, FamilyFilterTile, FamilyHeader, FamilyInitials, FamilyMonthCalendar, FamilyMonthNav, FamilyPagination, FamilySelect, FamilyState, FamilyStatusBadge, FamilySwitch, FamilyTextInput, FamilyThemeControl, FamilyThemeSwitch } from './index'
import { FamilyProvider } from './theme'

const renderUI = (element: React.ReactNode) => render(<FamilyProvider env="test">{element}</FamilyProvider>)

describe('Componenti condivisi', () => {
  it('espone un pulsante icona con nome e azione', () => {
    const click = vi.fn()
    renderUI(<FamilyActionIcon aria-label="Aggiungi" onClick={click}>+</FamilyActionIcon>)
    fireEvent.click(screen.getByRole('button', { name: 'Aggiungi' }))
    expect(click).toHaveBeenCalledOnce()
  })
  it('mostra il badge, le iniziali decorative e la data', () => {
    renderUI(<><FamilyStatusBadge tone="mint">Confermato</FamilyStatusBadge><FamilyInitials name="Giulia Esempio" data-testid="avatar" /><FamilyDateTile day={12} label="Gen" /></>)
    expect(screen.getByText('Confermato').closest('[data-tone]')).toHaveAttribute('data-tone', 'mint')
    expect(screen.getByTestId('avatar')).toHaveTextContent('GE')
    expect(screen.getByTestId('avatar')).toHaveAttribute('aria-hidden', 'true')
    expect(screen.getByText('12')).toBeInTheDocument()
  })
  it('mostra intestazione e stato vuoto forniti dall’app', () => {
    renderUI(<><FamilyHeader title="Casa" subtitle="Famiglia" href="/casa" /><FamilyEmptyState title="Nessun elemento">Aggiungine uno.</FamilyEmptyState></>)
    expect(screen.getByRole('link', { name: /Casa/ })).toHaveAttribute('href', '/casa')
    expect(screen.getByText('Nessun elemento')).toBeInTheDocument()
  })
  it('mostra lo stato di caricamento e permette di riprovare un errore', () => {
    const retry = vi.fn()
    const { rerender } = renderUI(<FamilyState loading loadingLabel="Caricamento" error="Errore" retryLabel="Riprova" onRetry={retry} />)
    expect(screen.getByRole('status')).toHaveTextContent('Caricamento')
    rerender(<FamilyProvider env="test"><FamilyState loadingLabel="Caricamento" error="Errore" retryLabel="Riprova" onRetry={retry} /></FamilyProvider>)
    expect(screen.getByRole('alert')).toHaveTextContent('Errore')
    fireEvent.click(screen.getByRole('button', { name: 'Riprova' }))
    expect(retry).toHaveBeenCalledOnce()
  })
  it('espone selezione e azione dei filtri', () => {
    const change = vi.fn()
    renderUI(<FamilyFilterTile selected value={3} onClick={change}>Da fare</FamilyFilterTile>)
    const tile = screen.getByRole('button', { name: '3 Da fare' })
    expect(tile).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(tile)
    expect(change).toHaveBeenCalledOnce()
  })
  it('espone navigazione e filtro selezionati con azioni accessibili', () => {
    const change = vi.fn()
    renderUI(<><FamilyFilterChip selected>Attivi</FamilyFilterChip><FamilyBottomNavigation label="Sezioni" value="home" onChange={change} items={[{ value: 'home', label: 'Home', icon: 'H' }, { value: 'profile', label: 'Profilo', icon: 'P' }]} /></>)
    expect(screen.getByRole('button', { name: 'Attivi' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    fireEvent.click(screen.getByRole('button', { name: 'Profilo' }))
    expect(change).toHaveBeenCalledWith('profile')
  })
  it('mantiene accessibili e interattivi i campi', () => {
    renderUI(<><FamilyTextInput label="Nome" /><FamilySelect label="Stato" data={['Aperto']} /><FamilyCheckbox label="Confermo" /><FamilySwitch label="Attivo" /></>)
    fireEvent.change(screen.getByRole('textbox', { name: 'Nome' }), { target: { value: 'Ada' } })
    expect(screen.getByRole('textbox', { name: 'Nome' })).toHaveValue('Ada')
    expect(screen.getByRole('combobox', { name: 'Stato' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('checkbox', { name: 'Confermo' }))
    expect(screen.getByRole('checkbox', { name: 'Confermo' })).toBeChecked()
    fireEvent.click(screen.getByRole('switch', { name: 'Attivo' }))
    expect(screen.getByRole('switch', { name: 'Attivo' })).toBeChecked()
  })
  it('permette di mantenere il bordo Mantine durante una migrazione', () => {
    renderUI(<><FamilyCheckbox label="Family" /><FamilyCheckbox label="Mantine" familyBorder={false} /></>)
    const family = screen.getByRole('checkbox', { name: 'Family' })
    const mantine = screen.getByRole('checkbox', { name: 'Mantine' })
    expect(family.closest('.family-field')).not.toBeNull()
    expect(mantine.closest('.family-field')).toBeNull()
    fireEvent.click(mantine)
    expect(mantine).toBeChecked()
  })
  it('conserva gli stili applicativi a badge e paginazione quando richiesto', () => {
    renderUI(<><FamilyStatusBadge familyStyle={false} data-tone="enrolled">Iscritto</FamilyStatusBadge><FamilyPagination familyActiveBorder={false} total={2} /></>)
    const badge = screen.getByText('Iscritto').closest('.mantine-Badge-root')
    expect(badge).not.toBeNull()
    expect(badge).toHaveAttribute('data-tone', 'enrolled')
    expect(badge).not.toHaveClass('family-status-badge')
    expect(screen.getByRole('button', { name: '1' }).closest('.family-pagination')).toBeNull()
  })
  it('permette di cambiare il tema da pulsante e interruttore', () => {
    renderUI(<><FamilyThemeControl darkLabel="Attiva scuro" lightLabel="Attiva chiaro" darkIcon="D" lightIcon="L" /><FamilyThemeSwitch label="Tema scuro" /></>)
    fireEvent.click(screen.getByRole('button', { name: 'Attiva scuro' }))
    expect(screen.getByRole('button', { name: 'Attiva chiaro' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('switch', { name: 'Tema scuro' })).toBeChecked()
    fireEvent.click(screen.getByRole('switch', { name: 'Tema scuro' }))
    expect(screen.getByRole('button', { name: 'Attiva scuro' })).toBeInTheDocument()
  })
})

describe('Calendario', () => {
  const weekdays = ['Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab', 'Dom'] as const
  it('notifica navigazione e rispetta i limiti impostati dall’app', () => {
    const next = vi.fn()
    renderUI(<FamilyMonthNav label="Gennaio 2027" previousLabel="Precedente" nextLabel="Successivo" previousIcon="‹" nextIcon="›" previousDisabled onPrevious={() => {}} onNext={next} />)
    expect(screen.getByRole('button', { name: 'Precedente' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Successivo' }))
    expect(next).toHaveBeenCalledOnce()
  })
  it('mostra anno bisestile, stato e selezione senza dipendere dai turni', () => {
    const select = vi.fn()
    renderUI(<FamilyMonthCalendar month="2028-02" label="Febbraio" weekdays={weekdays} days={[{ date: '2028-02-29', label: 'Appuntamento', tone: 'orange' }]} today="2028-02-01" selectedDate="2028-02-29" onSelect={select} />)
    const day = screen.getByRole('button', { name: '2028-02-29, Appuntamento' })
    expect(day).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: '2028-02-01' })).toHaveAttribute('aria-current', 'date')
    fireEvent.click(day)
    expect(select).toHaveBeenCalledWith('2028-02-29')
    expect(screen.queryByRole('button', { name: '2028-02-30' })).not.toBeInTheDocument()
  })
  it('rifiuta mesi non validi', () => {
    expect(() => renderUI(<FamilyMonthCalendar month="2028-13" label="Mese" weekdays={weekdays} onSelect={() => {}} />)).toThrow(RangeError)
  })
})
