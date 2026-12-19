# Family UI Kit

Libreria React basata su Mantine, ispirata all'interfaccia di Turni Circolo NOI. È un primo estratto sperimentale: API e grafica possono cambiare prima della prima release stabile.

## Requisiti

- Node.js 22.14 o superiore per lo sviluppo; CI su Node 24.
- React e React DOM 19, Mantine core, hooks e dates 9.9.1 o successivi nella stessa major, e dayjs 1.11. Queste dipendenze sono `peerDependencies`: l'applicazione le installa e mantiene una sola istanza.
- La compatibilità con React 18 e i frontend non React non è ancora verificata.

## Sviluppo

```sh
npm ci
npm run check
npm test
npx vite build && npx tsc -p tsconfig.build.json && node scripts/copy-css.mjs
npm run storybook
```

Storybook è raggiungibile all'indirizzo stampato nel terminale. Offre esempi e controlli di accessibilità interattivi; la build di Storybook è eseguita in CI. I controlli a11y non sono ancora eseguiti automaticamente in CI.

## Utilizzo nel frontend

Il pacchetto è ancora privato e non è pubblicato su un registry. Per provarlo usare il tarball generato con `npm pack` e installarlo insieme alle peer dependency in un progetto React di prova.

```tsx
import '@fontsource-variable/outfit'
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import '@ebordoni/family-ui/styles.css'
import { FamilyProvider, FamilyButton, FamilyCard, FamilyDialog } from '@ebordoni/family-ui'

function App() {
  return <FamilyProvider defaultColorScheme="light">
    <FamilyCard>
      <h2>Ciao!</h2>
      <FamilyButton>Conferma</FamilyButton>
    </FamilyCard>
  </FamilyProvider>
}
```

L'app controlla lo stato di `FamilyDialog` tramite `opened` e `onClose` e fornisce un'etichetta accessibile con `closeLabel`. Il dialogo è a schermo intero fino a 720 px; `fullScreen` può essere passato esplicitamente per sovrascrivere il comportamento. La UI dell'app decide testi e traduzioni.

Per un dialogo compatto con layout Mantine anche su mobile, usare `presentation="standard"`; `fullScreen` rimane comunque configurabile. `FamilyAlert` lascia visibili i contenuti per evitare il taglio di pulsanti e ombre: `overflowVisible={false}` conserva il comportamento Mantine quando la schermata lo richiede.

Gli stili di Mantine devono essere importati prima di quelli del kit; il font viene distribuito come dipendenza. Il provider non imposta un colore di sfondo sul `body`: l'app può usare `var(--family-paper)`.

## Componenti

Ogni componente React è in un file dedicato in `src/components/` ed è esportato dal punto di ingresso del pacchetto. Gli esempi sono in Storybook.

| Categoria | Componenti |
| --- | --- |
| Azioni e contenitori | `FamilyButton`, `FamilyActionIcon`, `FamilyCard`, `FamilyDialog`, `FamilyHeader` |
| Stato e feedback | `FamilyStatusBadge`, `FamilyInitials`, `FamilyEmptyState`, `FamilyState`, `FamilyAlert`, `FamilyProgress` |
| Navigazione | `FamilyMenu`, `FamilyTabs`, `FamilyBottomNavigation`, `FamilyPagination`, `FamilyMonthNav`, `FamilyMonthCalendar` |
| Selezione e dati | `FamilyDateTile`, `FamilyFilterTile`, `FamilyFilterChip`, `FamilyOption`, `FamilyTextInput`, `FamilyPasswordInput`, `FamilyTextarea`, `FamilyNumberInput`, `FamilySelect`, `FamilyMultiSelect`, `FamilyFileInput`, `FamilyDatePickerInput`, `FamilyMonthPickerInput`, `FamilyTimePicker`, `FamilyCheckbox`, `FamilySwitch` |
| Tema | `FamilyThemeControl`, `FamilyThemeSwitch` |

`FamilyMenu` e `FamilyTabs` mantengono le API composte di Mantine, con gli stili applicati dal provider. `FamilyActionIcon` richiede un nome accessibile (`aria-label`). I messaggi di `FamilyState`, le etichette dei controlli tema, le icone e i testi delle intestazioni sono forniti dall'app.

`FamilyCheckbox` usa normalmente il bordo Family; `familyBorder={false}` mantiene il bordo Mantine per le schermate migrate che lo richiedono.

Per conservare stili specifici già presenti in un'app, `FamilyStatusBadge` accetta `familyStyle={false}` e `FamilyPagination` accetta `familyActiveBorder={false}`; le impostazioni predefinite mantengono lo stile Family.

`FamilyMonthCalendar` riceve il mese ISO (`YYYY-MM`), i nomi dei giorni a partire da lunedì, i dati e i callback dall'app; non conosce turni o prenotazioni. Il chiamante imposta data odierna, data selezionata, nomi accessibili, eventuali giorni disabilitati e significato dei colori. `FamilyMonthNav` riceve etichetta, callback e disabilitazione: è l'app a calcolare il mese successivo o precedente. Per l'uso effettivo restano da verificare i comportamenti specifici del calendario Turni.

Vedi [architettura](docs/architecture.md) per responsabilità, limiti e prossimi passi.
