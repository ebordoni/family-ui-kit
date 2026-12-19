import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { createRef } from 'react'
import { FamilyAlert, FamilyButton, FamilyCard, FamilyDialog } from './index'
import { FamilyProvider } from './theme'

const renderUI = (element: React.ReactNode) => render(<FamilyProvider env="test">{element}</FamilyProvider>)

describe('FamilyButton', () => {
  it('espone il riferimento al pulsante o al link per gestire il focus', () => {
    const buttonRef = createRef<HTMLButtonElement>()
    const linkRef = createRef<HTMLAnchorElement>()
    renderUI(<><FamilyButton ref={buttonRef}>Indietro</FamilyButton><FamilyButton component="a" href="/" ref={linkRef}>Home</FamilyButton></>)
    buttonRef.current?.focus()
    expect(screen.getByRole('button', { name: 'Indietro' })).toHaveFocus()
    linkRef.current?.focus()
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus()
  })
  it('propaga il click e rispetta lo stato disabilitato', () => {
    const click = vi.fn()
    const { rerender } = renderUI(<FamilyButton onClick={click}>Salva</FamilyButton>)
    fireEvent.click(screen.getByRole('button', { name: 'Salva' }))
    expect(click).toHaveBeenCalledTimes(1)
    rerender(<FamilyProvider env="test"><FamilyButton disabled onClick={click}>Salva</FamilyButton></FamilyProvider>)
    expect(screen.getByRole('button', { name: 'Salva' })).toBeDisabled()
    fireEvent.click(screen.getByRole('button', { name: 'Salva' }))
    expect(click).toHaveBeenCalledTimes(1)
  })
})

describe('FamilyCard', () => {
  it('mostra contenuto e attributi forniti dal chiamante', () => {
    renderUI(<FamilyCard aria-label="Riepilogo" role="region"><h2>Prossimo evento</h2></FamilyCard>)
    expect(screen.getByRole('region', { name: 'Riepilogo' })).toHaveTextContent('Prossimo evento')
  })
})

describe('FamilyDialog', () => {
  it('mantiene compatto il dialogo standard su mobile e conserva la chiusura accessibile', () => {
    const original = window.matchMedia
    window.matchMedia = (query) => ({ matches: true, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false } })
    try {
      const close = vi.fn()
      renderUI(<FamilyDialog presentation="standard" opened onClose={close} title="Conferma" closeLabel="Chiudi finestra">Test</FamilyDialog>)
      expect(screen.getByRole('dialog')).not.toHaveAttribute('data-full-screen')
      fireEvent.click(screen.getByRole('button', { name: 'Chiudi finestra' }))
      expect(close).toHaveBeenCalledOnce()
    } finally { window.matchMedia = original }
  })
  it('rende titolo e chiusura accessibili e richiama onClose', () => {
    const close = vi.fn()
    renderUI(<FamilyDialog opened onClose={close} title="Dettagli" closeLabel="Chiudi dettagli">Contenuto</FamilyDialog>)
    expect(screen.getByRole('dialog', { name: 'Dettagli' })).toHaveTextContent('Contenuto')
    fireEvent.click(screen.getByRole('button', { name: 'Chiudi dettagli' }))
    expect(close).toHaveBeenCalledTimes(1)
  })
  it('non mostra il contenuto quando è chiuso', () => {
    renderUI(<FamilyDialog opened={false} onClose={() => {}} title="Dettagli" closeLabel="Chiudi">Contenuto privato</FamilyDialog>)
    expect(screen.queryByText('Contenuto privato')).not.toBeInTheDocument()
  })
  it('usa la modalità a schermo intero su mobile e rispetta un override esplicito', () => {
    const original = window.matchMedia
    window.matchMedia = (query) => ({ matches: true, media: query, onchange: null, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {}, dispatchEvent() { return false } })
    try {
      const { rerender } = renderUI(<FamilyDialog opened onClose={() => {}} title="Mobile" closeLabel="Chiudi">Test</FamilyDialog>)
      expect(screen.getByRole('dialog')).toHaveAttribute('data-full-screen', 'true')
      rerender(<FamilyProvider env="test"><FamilyDialog opened onClose={() => {}} title="Mobile" closeLabel="Chiudi" fullScreen={false}>Test</FamilyDialog></FamilyProvider>)
      expect(screen.getByRole('dialog')).not.toHaveAttribute('data-full-screen')
    } finally { window.matchMedia = original }
  })
})

describe('FamilyAlert', () => {
  it('consente di mantenere il ritaglio Mantine', () => {
    renderUI(<><FamilyAlert role="alert">Visibile</FamilyAlert><FamilyAlert role="status" overflowVisible={false}>Compatto</FamilyAlert></>)
    expect(screen.getByRole('alert')).toHaveClass('family-alert')
    expect(screen.getByRole('status')).not.toHaveClass('family-alert')
  })
})
