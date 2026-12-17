# Family UI Kit

Libreria React basata su Mantine, ispirata all'interfaccia di Turni Circolo NOI. È un primo estratto sperimentale: API e grafica possono cambiare prima della prima release stabile.

## Requisiti

- Node.js 22.14 o superiore per lo sviluppo; CI su Node 24.
- React e React DOM 19, Mantine core e hooks 9.9.1 o successivi nella stessa major. Queste dipendenze sono `peerDependencies`: l'applicazione le installa e mantiene una sola istanza.
- La compatibilità con React 18 e i frontend non React non è ancora verificata.

## Sviluppo

```sh
npm ci
npm run check
npm test
npm run build
npm run storybook
```

Storybook è raggiungibile all'indirizzo stampato nel terminale. Offre esempi e controlli di accessibilità interattivi; la build di Storybook è eseguita in CI. I controlli a11y non sono ancora eseguiti automaticamente in CI.

## Utilizzo nel frontend

Il pacchetto è ancora privato e non è pubblicato su un registry. Per provarlo usare il tarball generato con `npm pack` e installarlo insieme alle peer dependency in un progetto React di prova.

```tsx
import '@fontsource-variable/outfit'
import '@mantine/core/styles.css'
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

Gli stili di Mantine devono essere importati prima di quelli del kit; il font viene distribuito come dipendenza. Il provider non imposta un colore di sfondo sul `body`: l'app può usare `var(--family-paper)`.

Vedi [architettura](docs/architecture.md) per responsabilità, limiti e prossimi passi.
