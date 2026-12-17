# Architettura

## Obiettivo

Centralizzare l'identità visiva delle app React, derivata dal design di Turni Circolo NOI, mantenendo logica di dominio, accesso ai dati, routing, autenticazione e traduzioni nelle singole app. L'estrazione attuale non modifica Turni e non è ancora una migrazione dell'app.

## Struttura

- `src/theme.tsx`: tema, resolver CSS e provider Mantine.
- `src/styles.css`: token CSS e stili dei soli componenti condivisi, con prefisso `family-`.
- `src/components.tsx`: primi tre componenti React: pulsante, card e dialogo responsive.
- `stories/`: esempi interattivi per temi chiaro/scuro.
- `src/components.test.tsx`: verifiche di comportamento e accessibilità di base.

Mantine e React restano dipendenze esterne alla build. I componenti primitivi Mantine si possono utilizzare direttamente; si aggiungono wrapper al kit solo quando introducono un pattern condiviso. I token sono CSS, ma questi tre componenti dipendono da React e Mantine: non costituiscono un kit già pronto per Ink House o Cars Manager.

## Contratti iniziali

- `FamilyProvider`: espone le opzioni del provider Mantine, con tema e resolver del kit. Le app mantengono le proprie chiavi di persistenza del tema, se necessarie.
- `FamilyButton`: proprietà del pulsante Mantine e del pulsante HTML; supporta le varianti Mantine.
- `FamilyCard`: contenitore basato su Mantine Paper; il chiamante definisce semantica, contenuto e azioni.
- `FamilyDialog`: proprietà del Modal Mantine, etichetta di chiusura obbligatoria e adattamento a schermo intero fino a 720 px, con `fullScreen` esplicito come override. Gestione dello stato affidata all'app.

## Verifiche e limiti

I test automatici verificano click/disabilitazione, contenuto della card, etichetta e chiusura del dialogo. Storybook consente revisione manuale nei due temi, ma attualmente non garantisce il confronto visivo con Turni né un audit completo di accessibilità. Prima dell'adozione in produzione servono prova da pacchetto installato, confronto delle schermate di riferimento desktop/mobile, verifica di focus/tastiera e un'app pilota.

I token chiaro/scuro corrispondono alle parti utilizzate dai primi tre componenti, non all'intera palette semantica di Turni. Altri pattern si estraggono solo dopo averne verificato l'uso in più app. La compatibilità con React 18, l'isolamento tra CSS di app preesistenti e la strategia per interfacce non React restano da valutare.

Il pacchetto è temporaneamente `private` e senza licenza di distribuzione scelta; nome definitivo, pubblicazione npm, versionamento pubblico e licenza richiedono una decisione esplicita. Un repository GitHub pubblico non equivale automaticamente a una licenza open source.
