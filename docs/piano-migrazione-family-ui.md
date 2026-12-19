# Piano di migrazione Family UI

Aggiornato il 19 dicembre 2026. Il piano è incrementale: ogni schermata passa alla fase successiva dopo il confronto visivo e la verifica delle interazioni. Le voci completate indicano soltanto i controlli effettivamente svolti.

## Stato generale

| Fase | Stato | Risultato o prossima attività |
| --- | --- | --- |
| Repository e architettura del kit | Completata, evoluzione continua | Repository GitHub, componenti separati, tema Mantine, Storybook e test. |
| Porting iniziale dei componenti di Turni | Avanzato | Componenti condivisi, picker, dialoghi e varianti di compatibilità; proseguire con le lacune emerse dalle app. |
| Refactoring Turni | Implementazione completata e CI verificata | Controlli di prodotto, badge e paginazione migrati; audit, test e mockup locale verificati. |
| Migrazione delle altre app | In corso | DREAME_CONTROLLER migrata e verificata in simulazione; restano le altre app del workspace. |
| Pubblicazione su npm | Successiva alla stabilizzazione | Definire versionamento, distribuzione, release e compatibilità; nel frattempo Turni usa un commit Git fissato. |

## Turni: attività e verifiche

- [x] Integrare il kit tramite dipendenza Git e tema condiviso, mantenendo gli override necessari.
- [x] Migrare progressivamente profilo, turni personali, accessi, modelli, impostazioni, amministratori, turni e relative iscrizioni, dialoghi e controlli principali del calendario.
- [x] Confrontare numerosi stati con il mockup originale in tema chiaro e scuro, a larghezze mobile e desktop; verificare, nei dati dimostrativi, accesso, cambio PIN, attivazione amministratore, impostazioni, iscrizione e annullamento, inviti e gestione iscrizioni.
- [x] Correggere il ritaglio del pulsante di riprova e aggiungere al kit supporto a dialoghi compatti, bordi compatibili e gestione del focus.
- [x] Verificare su mock push l'interfaccia e le operazioni di attivazione e disattivazione; non equivale a una verifica delle notifiche su dispositivi reali.
- [x] Integrare la revisione del kit che supporta stili applicativi per badge e paginazione; confrontare gli usi nei flussi verificati, inclusi stati selezionati e disabilitati.
- [x] Concludere l'audit dei controlli di prodotto individuati, lasciando a Mantine le primitive strutturali e composte necessarie.
- [x] Rieseguire controllo TypeScript, 25 test, build, confronti visuali e funzionali e smoke test del mockup ricostruito.
- [x] Ripristinare la configurazione precedente del proxy di confronto e chiudere i processi dimostrativi avviati per le verifiche.
- [x] Documentare i limiti: i confronti coprono gli stati esercitati, non tutti i dispositivi o gli errori; le notifiche push sono state simulate.

- [x] Verificare la pipeline GitHub del commit Turni f7df23a: esito positivo.
- [ ] Rendere riutilizzabili e automatici in repository i confronti visuali oggi eseguiti con script temporanei; integrare le verifiche di accessibilità e dispositivi reali più rilevanti.

## DREAME_CONTROLLER

- [x] Verificare stack e compatibilità: React 19, aggiornamento da Mantine 8 a 9 e revisione Git fissata di Family UI.
- [x] Migrare schermata robot, mappa, selezione stanze, controlli, predefiniti e messaggi al tema e ai componenti condivisi.
- [x] Correggere la selezione delle stanze e aggiungere test frontend per il comando e il blocco delle impostazioni incompatibili.
- [x] Verificare build e test, immagine Docker e Ingress simulato, oltre a visualizzazione e flussi con dati fittizi su mobile e desktop.
- [x] Verificare la nuova pipeline GitHub: build, test e build Docker riusciti sul commit a318378.
- [ ] Verificare l'add-on su Home Assistant: i comandi al robot reale non sono stati esercitati.

## App successive

1. Per ogni repository, verificare stack frontend, versione di React/Mantine, dipendenze e stato Git; identificare eventuali app non compatibili con il kit React.
2. Scegliere una schermata rappresentativa e mappare componenti e comportamenti prima della migrazione.
3. Integrare una revisione fissata del kit e migrare un componente alla volta; verificare interazioni, accessibilità, responsive e temi disponibili.
4. Eseguire i controlli dell'app, integrare nel kit le lacune realmente riutilizzabili e pubblicare un checkpoint prima di proseguire.
5. Ripetere per le schermate successive e poi per l'app successiva; evitare una sostituzione massiva.

## Stabilizzazione e release

- Definire API pubbliche, compatibilità, deprecazioni, versioni e processo di rilascio del kit.
- Consolidare documentazione e Storybook con esempi delle varianti effettivamente usate e test significativi.
- Prima della pubblicazione npm, verificare packaging, licenza, accesso al registry e CI; poi sostituire i riferimenti Git con versioni rilasciate e verificare ogni app.

## Scelta del modello e strumenti

| Attività incrementale | Scelta consigliata |
| --- | --- |
| Censire un'app e individuare i componenti | Modello leggero o intermedio; ricerche mirate nel repository. |
| Sostituire un componente già supportato e verificare tipi e test | Modello leggero o intermedio; controlli locali e confronto browser. |
| Confrontare una schermata con mockup e testare interazioni | Modello con capacità visive e strumenti browser; una schermata per volta. |
| Risolvere differenze complesse, progettare API o gestire regressioni | Modello più capace per il singolo problema; test mirati prima di proseguire. |
| Preparare release, versionamento e distribuzione npm | Modello più capace per la revisione finale; CI e documentazione del kit. |

Preferire il riuso degli script di verifica e dei risultati già ottenuti; assegnare contesto e file strettamente necessari a ciascun task.
