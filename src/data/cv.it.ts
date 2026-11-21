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
    stack: "TypeScript, PostgreSQL, Docker e Kubernetes",
    valueProposition:
      "Progetta sistemi web data-driven end to end e li fa girare fuori da localhost. Base in Ticino, Svizzera. Lavora in italiano e in inglese.",
    // TODO(user): allineare al wording confermato su permesso di lavoro / cittadinanza.
    workAuthorization: "Nessuna sponsorizzazione del visto necessaria",
    // TODO(user): confermare preavviso e se mantenere il remoto UE.
    openTo:
      "Disponibile per ruoli mid-level backend, platform o full-stack in Svizzera (Ticino, Zug, Zurigo)",
  },
  glance: {
    areas: [
      {
        title: "Core",
        description:
          "TypeScript/Node.js, PostgreSQL + Prisma, Docker + Kubernetes self-hosted (k3s) + Linux, Next.js/React.",
      },
      {
        title: "Anche",
        description:
          "CI/CD (GitHub Actions), integrazioni REST/SOAP, Figma-to-code, PHP (manutenzione legacy).",
      },
    ],
    also: "Pratica laterale: Solidity/NFT, Blender/Fusion 360, suite Adobe, Three.js.",
  },
  about: {
    title: "Dati, API e deploy",
    subtitle: "Full stack orientato al backend: sistemi TypeScript che escono da localhost.",
    paragraphs: [
      "Sono un ingegnere full stack orientato al backend, con base in Ticino. Costruisco sistemi web data-driven in TypeScript e Node.js, li modello in PostgreSQL con Prisma e li faccio girare con Docker — anche su un homelab Kubernetes (k3s) e Proxmox self-hosted, non solo sul laptop.",
      "In Franklin Switzerland sviluppo applicazioni interne, automazioni PHP e integrazioni CMS/CRM in un team internazionale in inglese, e ho portato il sito aziendale da Figma alla produzione in Next.js. Prima ho lavorato per più di due anni in SL Technology, progettando database relazionali e personalizzando backend PHP raccogliendo i requisiti direttamente con i clienti.",
      "Lavoro in italiano e in inglese. La pratica laterale in Solidity, modellazione 3D e graphic design resta secondaria rispetto al lavoro backend e platform per cui voglio essere assunto.",
    ],
  },
  skillTiers: {
    daily: { title: "Strumenti quotidiani", description: "Quello con cui sviluppo e rilascio." },
    working: {
      title: "Conoscenza operativa e progetti personali",
      description: "Usati al lavoro o nei miei progetti, non ogni giorno.",
    },
  },
  skillLabels: {
    "REST and SOAP APIs": "API REST e SOAP",
    "Cursor (AI-assisted development)": "Cursor (sviluppo assistito da AI)",
  },
  experience: {
    "franklin-switzerland": {
      location: "Sorengo, Svizzera",
      context: "Team internazionale, lingua di lavoro principale l'inglese.",
      bullets: [
        "Ho sviluppato applicazioni web interne, tra cui strumenti per generare email personalizzate e codici QR.",
        "Ho mantenuto il sito PHP esistente: automazioni, patch, correzioni di sicurezza e supporto tecnico continuo.",
        "Ho integrato piattaforme CMS e CRM e form incorporati, personalizzandone il comportamento con moduli YAML e CSS custom.",
        "Ho portato il sito aziendale da Figma alla produzione in React, Next.js, TypeScript e Tailwind CSS.",
      ],
    },
    "sl-technology": {
      location: "Crema, Italia",
      bullets: [
        "Ho analizzato, progettato e gestito database relazionali per mantenere i dati organizzati e le query efficienti.",
        "Ho raccolto i requisiti direttamente con i clienti, proposto soluzioni tecniche e risolto problemi di business e IT in produzione.",
        "Ho sviluppato e mantenuto applicazioni web in PHP per la gestione dei processi aziendali, estendendole con plugin e librerie di terze parti.",
        "Ho debuggato e supportato sistemi live tra backend PHP e front end Bootstrap 4/5.",
      ],
    },
    zucchetti: {
      location: "Lodi, Italia",
      bullets: [
        "Sono entrato in un team di R&S dopo una formazione di due mesi su Java, JavaScript, SQL, T-SQL, Linux e programmazione concorrente.",
        "Ho progettato database e interfacce utente orientati a flussi semplici e usabili.",
        "Ho lavorato in un ambiente conforme allo standard di sicurezza delle informazioni ISO/IEC 27001.",
      ],
    },
  },
  education: {
    // TODO(user): confirm the official Italian name of the diploma.
    "iis-galilei": { qualification: "Diploma in Informatica", location: "Crema, Italia" },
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
        "Confronto affiancato tra strategie, profitti e perdite realizzati e non realizzati, e un report fiscale annuale esportabile in CSV o JSON. Motore, import CSV e report fiscale hanno test Vitest. Oggi limitato al CSV Kraken; non sostituisce una consulenza fiscale professionale.",
      decisions: [
        "Motore del costo di carico con FIFO, LIFO e costo medio, commissioni incluse",
        "decimal.js per ogni importo, così i calcoli monetari non usano mai la virgola mobile",
        "PostgreSQL come fonte di verità; i backup JSON sono solo un formato di scambio",
        "Prezzi salvati in CHF, EUR e USD; portafoglio valutato in CHF",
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
    arischiogatti: {
      outcome:
        "Sito pubblico per un'associazione di Crema che si occupa di gatti in difficoltà, progettato e sviluppato end to end e donato.",
      role: "Design e sviluppo full stack",
      problem:
        "L'associazione Arischiogatti di Crema accoglie gatti in difficoltà e trova loro una casa. Le serviva un sito pubblico con contenuti da aggiornare in autonomia.",
      approach:
        "Ho progettato il sito in Figma, sviluppato il front end in Next.js e TypeScript e configurato Drupal come CMS headless che fornisce i contenuti.",
      result: "Online in produzione su arischiogatti.it, donato all'associazione.",
      architecture: "Front end Next.js (React, TypeScript) → contenuti da Drupal headless (PHP)",
      imageAlt:
        "Home page di Arischiogatti: foto di un gatto tigrato dietro il titolo “Ogni zampa merita una seconda occasione” e un pulsante per conoscere i gatti",
    },
  },
  contact: {
    heading: "Parliamone",
    body: "Cerchi un profilo mid-level backend, platform o full-stack in Svizzera (Ticino, Zug, Zurigo)? L'email è il modo più rapido per contattarmi; va bene anche LinkedIn.",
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
    title: "Nicholas Codazzi – Full stack orientato al backend",
    description:
      "Full stack orientato al backend in Ticino. TypeScript/Node, PostgreSQL, Docker e Kubernetes (k3s) self-hosted; aperto a ruoli in Svizzera.",
    ogImageAlt:
      "Nicholas Codazzi, full stack orientato al backend: TypeScript, PostgreSQL, Docker, Kubernetes. Ticino, Svizzera.",
    locale: "it_CH",
  },
};
