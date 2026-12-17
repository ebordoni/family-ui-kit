# Architettura

## Obiettivo

Centralizzare l'identità visiva delle app React, derivata dal design di Turni Circolo NOI, mantenendo logica di dominio, accesso ai dati, routing, autenticazione e traduzioni nelle singole app. L'estrazione attuale non modifica Turni e non è ancora una migrazione dell'app.

## Struttura

- `src/theme.tsx`: tema, resolver CSS e provider Mantine.
- `src/styles.css`: token CSS e stili dei soli componenti condivisi, con prefisso `family-`.
- `src/components/`: un file `.tsx` per ciascun componente condiviso; `src/index.ts` è il punto di ingresso pubblico.
- `stories/`: esempi interattivi per temi chiaro/scuro.
- `src/*.test.tsx`: verifiche di comportamento e accessibilità di base.

Mantine, dayjs e React restano dipendenze esterne alla build. I componenti primitivi Mantine si possono utilizzare direttamente. I wrapper dei campi applicano lo stile condiviso, mentre `FamilyMenu` e `FamilyTabs` espongono le API composte Mantine con gli stili impostati dal provider. I token sono CSS, ma i componenti dipendono da React e Mantine: non costituiscono un kit già pronto per Ink House o Cars Manager.

## Contratti iniziali

- `FamilyProvider`: espone le opzioni del provider Mantine, con tema e resolver del kit. Le app mantengono le proprie chiavi di persistenza del tema, se necessarie.
- `FamilyButton`: proprietà del pulsante Mantine e del pulsante HTML; supporta le varianti Mantine.
- `FamilyCard`: contenitore basato su Mantine Paper; il chiamante definisce semantica, contenuto e azioni.
- `FamilyDialog`: proprietà del Modal Mantine, etichetta di chiusura obbligatoria e adattamento a schermo intero fino a 720 px, con `fullScreen` esplicito come override. Gestione dello stato affidata all'app.

## Mappatura del porting da Turni

| Turni | Nel kit |
| --- | --- |
| `DetailModal` e card/pulsanti | `FamilyDialog`, `FamilyCard`, `FamilyButton`, `FamilyActionIcon` |
| `Initials`, `Empty`, `State`, `ThemeControl`, `ThemeSwitch`, `Header` | Componenti equivalenti con contenuti e callback forniti dal chiamante |
| `MonthNav`, griglia di `MonthCalendar`, tile data, filtri e status pill | `FamilyMonthNav`, `FamilyMonthCalendar`, `FamilyDateTile`, `FamilyFilterTile`, `FamilyFilterChip`, `FamilyStatusBadge` |
| Navigazione mobile e righe di opzioni | `FamilyBottomNavigation`, `FamilyOption` |
| Campi, menu, tab, paginazione, avvisi e progressi Mantine | Componenti Family corrispondenti; Mantine continua a fornire il comportamento di base |
| `ShiftBadge`, `EnrollmentBadge`, `ShiftCard`, profili, iscrizioni, amministrazione, login e traguardi | Restano in Turni: contengono dati, regole, autenticazione o presentazione di dominio. I badge dei traguardi rimangono asset dell'app. |

La griglia generica non incorpora la selezione automatica dei giorni né le regole volontario/amministratore di Turni: una futura integrazione dovrà realizzare un adattatore e verificarne la parità. I componenti senza personalizzazione grafica specifica, ad esempio layout `Group`/`Stack`, testo, icone, ancore e utilità di copia, possono essere usati direttamente da Mantine; non vengono duplicati qui.

## Verifiche e limiti

I test automatici verificano interazioni significative, stati, etichette, calendario e componenti dei form. Storybook consente revisione manuale nei due temi, ma attualmente non garantisce il confronto visivo con Turni né un audit completo di accessibilità. Prima dell'adozione in produzione servono confronto delle schermate di riferimento desktop/mobile, verifica di focus/tastiera e un'app pilota.

I token chiaro/scuro coprono i componenti condivisi, non tutte le varianti e regole semantiche di Turni. La compatibilità con React 18, l'isolamento tra CSS di app preesistenti e la strategia per interfacce non React restano da valutare.

Il pacchetto è temporaneamente `private` e senza licenza di distribuzione scelta; nome definitivo, pubblicazione npm, versionamento pubblico e licenza richiedono una decisione esplicita. Un repository GitHub pubblico non equivale automaticamente a una licenza open source.
