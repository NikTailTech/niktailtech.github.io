import type { CvTranslation } from "@/types";

/**
 * Italian translation of the prose in cv.ts. Translate only; facts stay in cv.ts.
 * content.test.ts checks that every id, bullet and decision has a translation.
 */
export const cvIt: CvTranslation = {
  country: "Svizzera",
  languages: {
    it: { name: "Italiano", level: "Madrelingua" },
    en: { name: "Inglese", level: "C1" },
  },
  hero: {
    stack: "TypeScript, React e testing",
    valueProposition:
      "Software engineer con oltre 4 anni di esperienza nel rilascio di sistemi web di produzione end to end, da Figma al deploy, con test e CI per mantenerli affidabili.",
    workAuthorization: "Permesso B svizzero, nessuna sponsorizzazione necessaria",
    openTo: "Disponibile per ruoli Full Stack in Svizzera o da remoto dalla Svizzera",
  },
  glance: {
    areas: [
      {
        title: "Full Stack web",
        description:
          "Front end in Next.js, React e TypeScript, più React Native; back end in Node.js, PHP 8 e Drupal headless.",
      },
      {
        title: "Database e API",
        description:
          "PostgreSQL, MySQL e SQL Server con Prisma e Zod; integrazioni REST e SOAP, integrazioni CRM (Slate).",
      },
      {
        title: "DevOps e self-hosting",
        description:
          "Docker, Kubernetes (k3s) e Linux; CI/CD con GitHub Actions; test unitari, di integrazione e E2E (Vitest, Playwright); un homelab Proxmox.",
      },
    ],
  },
  about: {
    title: "Da Figma al deploy",
    subtitle:
      "Sistemi web di produzione con test, CI e infrastruttura — non solo demo su localhost.",
    paragraphs: [
      "Sono un Full Stack Engineer con base in Ticino e oltre 4 anni di esperienza nella costruzione di sistemi web di produzione. Mi piace seguire una funzionalità dall'inizio alla fine: il layout in Figma, l'interfaccia in React o Next.js, le API e il database dietro, i test e il deploy che la porta davanti agli utenti.",
      "In Franklin Switzerland ho progettato e realizzato il nuovo sito aziendale (Next.js su Drupal 11 headless), scegliendo lo stack e curando architettura, SEO e lead generation — messo in pausa prima del lancio per la ristrutturazione aziendale. Ho anche ridotto i tempi di caricamento del sito Drupal 9 esistente (oltre 1.400 pagine) da oltre 40 secondi a meno di 1 secondo. Prima, in SL Technology, ho consegnato oltre 5 applicazioni web ERP e MES per clienti in manifattura, edilizia e commercio, incluso un sistema di monitoraggio produzione in tempo reale alimentato da oltre 24 dispositivi.",
      "Mi interessa come si comporta il software una volta online. I miei progetti personali partono con test unitari, di integrazione e end-to-end in CI su GitHub Actions e girano in Docker su un homelab Proxmox e Kubernetes. Lavoro ogni giorno con Claude Code e Cursor.",
      "Fuori dal lavoro mi occupo di graphic design, modellazione 3D e stampa 3D.",
    ],
  },
  skillTiers: {
    languages: { title: "Linguaggi", description: "Quello che scrivo ogni giorno." },
    frontend: {
      title: "Frontend",
      description: "Interfacce, design system e consegna agli utenti.",
    },
    backend: {
      title: "Backend e API",
      description: "Servizi, integrazioni e sicurezza applicativa.",
    },
    databases: {
      title: "Database",
      description: "Progettazione relazionale e prestazioni.",
    },
    testing: {
      title: "Testing",
      description: "Copertura unitaria, di integrazione e end-to-end.",
    },
    devops: {
      title: "DevOps e infrastruttura",
      description: "Container, CI/CD e infrastruttura self-hosted.",
    },
    tools: {
      title: "Strumenti",
      description: "Sviluppo quotidiano e tooling per le API.",
    },
  },
  skillLabels: {
    "Python (scripting)": "Python (scripting)",
    "REST APIs": "API REST",
    "SOAP APIs": "API SOAP",
    "Drupal (headless, custom modules)": "Drupal (headless, moduli custom)",
    "Slate CRM integrations": "Integrazioni Slate CRM",
    "Authentication and application security": "Autenticazione e sicurezza applicativa",
    "Relational design": "Progettazione relazionale",
    "Query optimization": "Ottimizzazione delle query",
    Indexing: "Indicizzazione",
    "Unit, integration and end-to-end testing": "Test unitari, di integrazione e end-to-end",
    "Kubernetes (k3s)": "Kubernetes (k3s)",
    "GitHub Actions (CI/CD)": "GitHub Actions (CI/CD)",
    "ISO 27001 / 9001": "ISO 27001 / 9001",
  },
  experience: {
    "franklin-switzerland": {
      location: "Sorengo, Svizzera",
      context: "Team internazionale, lingua di lavoro principale l'inglese.",
      bullets: [
        "Ho progettato il nuovo sito aziendale in Figma, lo ho presentato ai Direttori per l'approvazione e lo ho realizzato (Next.js, React, TypeScript, Tailwind CSS) su Drupal 11 headless, scegliendo lo stack e curando architettura, SEO e lead generation; messo in pausa prima del lancio per la ristrutturazione aziendale.",
        "Ho ridotto i tempi di caricamento da oltre 40 secondi a meno di 1 secondo su un sito Drupal 9 di oltre 1.400 pagine, comprimendo e ridimensionando immagini e video.",
        "Ho realizzato strumenti web interni usati da oltre 50 collaboratori (generatori di email e codici QR), con un risparmio di 400–500 CHF all'anno.",
        "Ho sostituito una ricerca AI malfunzionante con un modulo Drupal custom basato su query regex su un database indicizzato: primi risultati in meno di 1 secondo, il resto in caricamento progressivo.",
        "Ho realizzato oltre 5 landing page con form Slate CRM ridisegnati (lead generation +100% anno su anno), più 3 moduli Drupal custom, script di automazione PHP/SQL e patch di sicurezza.",
      ],
    },
    "sl-technology": {
      location: "Crema, Italia",
      bullets: [
        "Ho consegnato oltre 5 applicazioni web ERP e MES per clienti in manifattura, edilizia e commercio; realizzato 2 app React Native; fatto mentoring a 2 sviluppatori lato cliente in un passaggio di manutenzione di 3 mesi.",
        "Ho progettato un sistema di monitoraggio produzione in tempo reale: oltre 24 dispositivi Raspberry Pi via REST verso SQL Server, dashboard operative live (PHP 8, JavaScript, jQuery, Bootstrap); ritardo dei dati ridotto da giorni a ore.",
        "Ho realizzato un portale di gestione turni (PHP, JavaScript, jQuery, Bootstrap 5, FullCalendar.io) per oltre 70 collaboratori su oltre 15 sedi di aziende clienti; assegnazione turni ridotta da quasi un giorno intero a circa 15 minuti.",
        "Ho realizzato un portale catalogo con oltre 30.000 prodotti, consigliando NoSQL al posto di tabelle con oltre 100 campi; protetto con password hashate, protezione brute-force e query parametrizzate.",
      ],
    },
    zucchetti: {
      location: "Lodi, Italia",
      bullets: [
        "Sono entrato in un team di Ricerca e Sviluppo dopo una formazione tecnica di due mesi (Java, SQL, Linux).",
        "Ho realizzato interfacce di portali enterprise (soprattutto form) in JavaScript con lo strumento interno dell'azienda; scritto query di database per estrazione e indicizzazione dei dati.",
        "Ho seguito l'intero ciclo develop, test e release sotto processi ISO/IEC 27001 e ISO 9001.",
      ],
    },
  },
  education: {
    "iis-galilei": { qualification: "Diploma in Informatica", location: "Crema, Italia" },
  },
  certifications: {
    "devops-labs": {
      name: "Corso completo e certificazione DevOps Engineer",
      issuer: "DevOpsLabs",
      status: "In corso",
    },
    "claude-academy": {
      name: "Claude Code 101 e Use Claude in your codebase",
      issuer: "Claude Academy",
      status: "In corso",
    },
  },
  projects: {
    "crypto-tracker": {
      outcome:
        "Tracker di portafoglio self-hosted che trasforma le transazioni crypto in costo di carico, profitti e perdite e un report fiscale annuale.",
      role: "Progetto personale",
      problem:
        "Calcolare a mano il costo di carico diventa ingestibile quando si accumulano swap, trasferimenti, ricompense di staking e commissioni pagate in altri asset, e il risultato dipende dal metodo contabile.",
      approach:
        "Un motore di calcolo riprocessa le transazioni in ordine cronologico e costruisce i lotti secondo FIFO, LIFO o costo medio, alimentato dagli import CSV di Kraken e dal ticker pubblico dei prezzi di Kraken.",
      result:
        "Confronto affiancato tra strategie, profitti e perdite realizzati e non realizzati, e un report fiscale annuale esportabile in CSV o JSON. Test unitari (Vitest), di integrazione su PostgreSQL reale e end-to-end (Playwright), tutti in CI su GitHub Actions. Viene rilasciato come immagine Docker multi-stage su GitHub Container Registry, con manifest Kubernetes validati in CI. Oggi limitato al CSV Kraken; non sostituisce una consulenza fiscale professionale.",
      decisions: [
        "Motore del costo di carico con FIFO, LIFO e costo medio, commissioni incluse",
        "decimal.js per ogni importo, così i calcoli monetari non usano mai la virgola mobile",
        "PostgreSQL come fonte di verità; i backup JSON sono solo un formato di scambio",
        "Prezzi salvati in CHF, EUR e USD; portafoglio valutato in CHF",
        "Tre livelli di test in CI: unit Vitest, integrazione su Postgres reale, E2E Playwright",
        "Immagine Docker multi-stage pubblicata su GHCR; manifest K8s validati in CI",
      ],
      dataModel:
        "Le transazioni alimentano un registro di lotti. Il motore apre e chiude lotti con FIFO, LIFO o costo medio (commissioni nel costo). Prisma mappa lo schema PostgreSQL; Zod valida gli import; gli importi usano decimal.js. I prezzi sono in CHF, EUR e USD; il patrimonio è valutato in CHF.",
      improvements: [
        "Adapter di import per formati CSV di exchange diversi da Kraken.",
        "Più casi Vitest sulle commissioni pagate in un asset diverso dal trade.",
      ],
      imageAlt:
        "Dashboard di Crypto Tracker con patrimonio totale, profitto, ROI, profitti e perdite realizzati e non realizzati e posizioni in CHF",
    },
    arischiogatti: {
      outcome:
        "Sito pubblico per un'associazione di Crema che si occupa di gatti in difficoltà, progettato e sviluppato end to end, donato e consegnato con formazione.",
      role: "Design e sviluppo full stack",
      problem:
        "L'associazione Arischiogatti di Crema accoglie gatti in difficoltà e trova loro una casa. Le serviva un sito pubblico con contenuti che il team possa aggiornare in autonomia.",
      approach:
        "Ho fatto approvare il design in Figma, sviluppato il front end in Next.js e TypeScript con Tailwind CSS e configurato Drupal come CMS headless così il team può modificare i contenuti da solo.",
      result:
        "Online in produzione su arischiogatti.it, donato all'associazione; deploy sull'hosting del cliente e formazione di uno sviluppatore junior su editing e codebase.",
      architecture: "Front end Next.js (React, TypeScript) → contenuti da Drupal headless (PHP)",
      imageAlt:
        "Home page di Arischiogatti: foto di un gatto tigrato dietro il titolo “Ogni zampa merita una seconda occasione” e un pulsante per conoscere i gatti",
    },
    "finance-tracker": {
      outcome:
        "App di finanza personale self-hosted per una situazione italo-svizzera, con conti in EUR e CHF e saldi derivati da un registro contabile.",
      role: "Progetto personale",
      problem:
        "Con conti in EUR e CHF divisi in buste di budget, ogni mese il denaro si sposta tra conti, buste e valute. Contare questi movimenti come entrate o spese falsa i numeri.",
      approach:
        "Un modello a registro in cui ogni saldo è calcolato da transazioni e trasferimenti, mai salvato. Trasferimenti e conversioni EUR–CHF sono un'entità a sé, separata da entrate e spese.",
      result:
        "Una dashboard con patrimonio netto che tiene conto del cambio e saldi per conto e busta, distribuibile con Docker Compose o su Kubernetes self-hosted con health check e PostgreSQL persistente. Progetto personale; non un ledger di livello bancario.",
      decisions: [
        "Saldi basati sul registro: nessun totale salvato che possa andare fuori sincrono",
        "Importi salvati come Decimal(19,4) e gestiti con decimal.js",
        "Le conversioni EUR–CHF usano un cambio configurabile e non contano mai come entrata o spesa",
        "Build Next.js standalone con Docker Compose e manifest Kubernetes, con probe su /api/health",
      ],
      dataModel:
        "I conti contengono buste. Entrate e spese vanno su una busta. Trasferimenti e conversioni EUR–CHF sono un'entità separata e non contano mai come entrata o spesa. I saldi derivano dal registro, mai salvati come totali.",
      diagram: `Conto (EUR | CHF)
  └── Busta (Needs | Play | Investment | Savings)

Entrata / spesa     →  registra su una busta
Trasferimento / FX  →  entità separata (non entrata né spesa)
Saldo               =  somma(movimenti)  // mai salvato`,
      improvements: [
        "Report più ricchi oltre i saldi per conto e busta in dashboard.",
        "Documentazione operativa più chiara per Docker Compose e i manifest Kubernetes fuori da questo homelab.",
      ],
      imageAlt:
        "Dashboard di Finance Tracker con i totali dei conti in EUR e CHF, ogni conto diviso in Needs, Play, Investment e Savings",
    },
  },
  contact: {
    heading: "Parliamone",
    body: "Cerchi un profilo Full Stack in Svizzera, o da remoto dalla Svizzera? L'email è il modo più rapido per contattarmi; va bene anche LinkedIn.",
    mailtoSubject: "Contatto dal portfolio",
    mailtoBody: `Ciao Nicholas,

ho visto il tuo portfolio e vorrei mettermi in contatto.

Ruolo / opportunità:
Azienda / contesto:
Tempistiche:

Un saluto,
`,
  },
  seo: {
    title: "Nicholas Codazzi – Full Stack Engineer (TypeScript)",
    description:
      "Full Stack Engineer in Ticino, Svizzera. TypeScript, React, Next.js e testing; aperto a ruoli in Svizzera o da remoto dalla Svizzera.",
    ogImageAlt:
      "Nicholas Codazzi, Full Stack Engineer: TypeScript, React, Next.js e testing. Ticino, Svizzera.",
    locale: "it_CH",
  },
};
