---
type: handoff
date: 2026-12-01
status: pronto-per-review
seq: 2
prev: docs/handoff/2026-11-16-public-redesign.md
tags: [portfolio, frontend, design, ink-and-paper]
---

## Obiettivo

Presentare il lavoro di Yintong in un portfolio React + Vite in inglese. La Home introduce il suo stack e i suoi interessi, About raccoglie il percorso professionale e Projects mostra i repository pubblici.

## A che punto siamo

Il restyling è sul branch remoto `design/graphics-animation`, commit `b46e87e`. Alla chiusura il branch locale era allineato e pulito prima di scrivere questo handoff. Lint, build e 263 test superati. Il percorso di About è stato verificato durante lo scroll in Chromium. Restano da provare a mano la versione finale della scia e la resa su altri browser. Nessun deploy effettuato nella sessione.

## Cosa abbiamo provato che NON ha funzionato

- Il puntatore a pennello e i segmenti arrotondati della scia sembravano palline accostate. Il titolare ha scelto una chiazza con un unico tratto continuo, affusolato e solidale al cursore.
- Il conteggio degli anni e il riferimento al tirocinio con Wireshark nella Home lasciavano poco spazio agli interessi personali. Il testo concordato distingue C# e .NET al lavoro dagli esperimenti con AI, stack e architetture nei progetti personali.

## Problemi incontrati e come li abbiamo risolti

- Git ereditava l’identità lavorativa dalla configurazione globale. Abbiamo impostato l’email personale a livello globale e locale, corretto autore e committer e verificato il nuovo hash remoto dopo il push con lease. Per i prossimi commit verificare con `git var GIT_AUTHOR_IDENT` e `git var GIT_COMMITTER_IDENT`.
- Dopo la rinomina del kit, alcune immagini puntavano ancora a `/brand/yintong-logos/`. Gli URL in uso iniziano con `/brand/logos/`.

## Decisioni prese

- Usare il riferimento illustrato “ink and paper” al posto del precedente design glass con hero WebGPU. Biografia, CV e PDF restano quelli del sito.
- Il percorso di About usa un tratto nero progressivo e sigilli giada. Con movimento ridotto l’intero percorso è leggibile da subito. Sul desktop chiazza e scia condividono lo stesso frame, con coda fino a 76 px e dissolvenza di 320 ms.
- Projects usa lo snapshot GitHub giornaliero e filtri per linguaggio. I primi due repository per ultimo push occupano provvisoriamente le posizioni in evidenza.

## File toccati

- `frontend/src/design.css` e `frontend/src/index.css` contengono stili, token e animazioni.
- `frontend/src/modules/public/InkTrail.tsx` e `frontend/public/ink-cursor.svg` definiscono scia e chiazza.
- `frontend/src/modules/public/about/experience-marker.css` gestisce il percorso e i sigilli delle esperienze.
- `frontend/src/shared/texts.ts` contiene la frase definitiva di «01 // Background».
- `frontend/public/brand/logos/` contiene il kit usato da navigazione, About, footer e favicon.
- `brand-guidelines.md` documenta il design approvato. La voce in `PROJECT.md` che ne propone ancora l’allineamento è superata. Per l’elenco completo delle modifiche usare `git show --stat b46e87e`.

## Dove vogliamo andare

Prova il branch nel browser, in particolare la continuità fra chiazza e scia nei cambi di direzione. Per il prossimo intervento sui contenuti, concorda con il titolare quali due progetti mettere in evidenza e cosa mostrare nelle card. Ritratto e sigillo personale restano decisioni aperte.

## Da sapere prima di toccare qualcosa

Leggi `PROJECT.md` e `PROFILE.md` all’avvio. Esegui `npm run dev`, lint, build e test da `frontend/`. I riferimenti visivi sono in `AGENT_DESIGN.md` e `portfolio-handoff/portfolio-handoff/reference/`. Il vecchio vendor WebGPU è ancora presente e inutilizzato. In questa versione il repository contiene solo il frontend.
