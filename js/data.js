// =========================================================================
// CONFIGURAZIONE CONTENUTI - AREA WEB CDMSI
// Per modificare link, descrizioni o aggiungere nuove app, modifica solo
// questo file senza toccare index.html o style.css.
// =========================================================================

const CDMSI_DATA = {
  // 1. STRUMENTI IN EVIDENZA (Card principali in cima alla pagina)
  tools: [
    {
      id: "cv-wizard",
      title: "Crea il tuo CV",
      desc: "Strumento guidato passo dopo passo per scrivere e scaricare il tuo Curriculum Vitae.",
      icon: "📄",
      badge: "Strumento guidato",
      type: "link",
      url: "apps/cv-wizard/index.html",
      newTab: true
    },
    {
      id: "email-generator",
      title: "Scrivi l'Email di candidatura",
      desc: "Compila 4 campi per preparare un testo chiaro e corretto da inviare insieme al tuo CV.",
      icon: "✉️",
      badge: "Pronto da copiare",
      type: "modal",
      modalTarget: "email-modal"
    },
    {
      id: "corso_ricerca_impiego",
      title: "Corso base: cercare lavoro in Ticino (15 min)",
      desc: "4 brevi moduli interattivi su strategia, CV, lettera e colloquio, più guida ai permessi e agenzie di collocamento.",
      icon: "📄",
      badge: "Strumento guidato",
      type: "link",
      url: "apps/corso_ricerca_impiego/index.html",
      newTab: true,
      hidden: true // <-- Metti false (o cancella la riga) quando sei pronto a pubblicarla
    },
    {
      id: "pc-help",
      title: "Pronto Soccorso PC",
      desc: "Come scrivere la @, trovare i file scaricati, salvare su chiavetta USB e chiudere in sicurezza.",
      icon: "🆘",
      badge: "Guida rapida",
      type: "modal",
      modalTarget: "help-modal"
    }
  ],

  // 2. LINK UTILI (Organizzati in 3 categorie chiare)
  categories: [
    {
      id: "lavoro",
      title: "Cercare lavoro e concorsi",
      icon: "💼",
      links: [
        {
          title: "Job-Room.ch",
          desc: "Portale ufficiale svizzero dei posti vacanti (URC / lavoro.swiss).",
          url: "https://www.job-room.ch",
          icon: "🇨🇭"
        },
        {
          title: "Tuttojob.ch",
          desc: "Annunci di lavoro in Ticino e Grigioni italiano.",
          url: "https://www.tuttojob.ch",
          icon: "🔎"
        },
        {
          title: "Jobs.ch",
          desc: "Uno dei principali portali di ricerca lavoro in Svizzera.",
          url: "https://www.jobs.ch/it/",
          icon: "📋"
        },
        {
          title: "Concorsi Cantonali (TI)",
          desc: "Posti di lavoro pubblicati dall'Amministrazione cantonale ticinese.",
          url: "https://www.ti.ch/concorsi",
          icon: "🏛️"
        },
        {
          title: "Indeed Svizzera",
          desc: "Motore di ricerca che raccoglie annunci da vari siti svizzeri.",
          url: "https://ch.indeed.com/?hl=it",
          icon: "🌐"
        }
      ]
    },
    {
      id: "orientamento",
      title: "Orientamento e formazione",
      icon: "🧭",
      links: [
        {
          title: "Orientamento.ch",
          desc: "Schede delle professioni, formazioni e Borsa posti di apprendistato.",
          url: "https://www.orientamento.ch",
          icon: "🎓"
        },
        {
          title: "Millestrade.ch",
          desc: "Informazioni su scuole, apprendistati e percorsi formativi in Ticino.",
          url: "https://www.millestrade.ch",
          icon: "🛤️"
        },
        {
          title: "Città dei mestieri (CDMSI)",
          desc: "Scopri gli atelier gratuiti, le consulenze e gli eventi in programma.",
          url: "https://www.cittadeimestieri.ti.ch",
          icon: "📍"
        }
      ]
    },
    {
      id: "utility",
      title: "Posta elettronica e strumenti utili",
      icon: "🛠️",
      links: [
        {
          title: "Gmail",
          desc: "Accedi alla tua casella di posta Google.",
          url: "https://mail.google.com",
          icon: "📧"
        },
        {
          title: "Bluewin Mail",
          desc: "Accedi alla tua casella di posta Swisscom / Bluewin.",
          url: "https://www.bluewin.ch/it/email/",
          icon: "📬"
        },
        {
          title: "Outlook / Hotmail",
          desc: "Accedi alla tua casella di posta Microsoft.",
          url: "https://outlook.live.com",
          icon: "📨"
        },
        {
          title: "PDF24 Tools",
          desc: "Unisci CV e certificati in un unico PDF o riduci il peso dei file (gratuito).",
          url: "https://tools.pdf24.org/it/",
          icon: "📎"
        },
        {
          title: "DeepL Traduttore",
          desc: "Traduci testi e candidature tra italiano, tedesco, francese e inglese.",
          url: "https://www.deepl.com/it/translator",
          icon: "🗣️"
        },
        {
          title: "Orario FFS",
          desc: "Calcola i tempi di viaggio in treno o bus per raggiungere un colloquio.",
          url: "https://www.ffs.ch",
          icon: "🚆"
        },
        {
          title: "Riconoscimento diplomi",
          desc: "Scopri la procedura per riconoscere un diploma estero",
          url: "https://www.riconoscimento.swiss",
          icon: "🛠️"
        },
        {
          title: "Permesso di lavoro",
          desc: "FAQ Sezione della popolazione - stranieri",
          url: "https://www4.ti.ch/di/spop/stranieri",
          icon: "🛠️"
        },
        {
          title: "Calcolo salario",
          desc: "Calcolatore dello stipendio a livello nazionale",
          url: "https://nlr.seco.admin.ch/home",
          icon: "🛠️"
        }
      ]
    }
  ],

  // 3. GUIDE RAPIDE "PRONTO SOCCORSO PC"
  pcHelp: [
    {
      title: "Come scrivere la chiocciola ( @ ) sulla tastiera svizzera",
      steps: [
        "Tieni premuto il tasto <strong>Alt Gr</strong> (si trova a destra della barra spaziatrice).",
        "Mentre lo tieni premuto, schiaccia il tasto <strong>2</strong> (in alto a sinistra).",
        "Rilascia entrambi i tasti: apparirà il simbolo <strong>@</strong>."
      ]
    },
    {
      title: "Dove trovo il CV o il file che ho appena scaricato?",
      steps: [
        "Premi insieme i tasti <strong>Ctrl + J</strong> nel browser per vedere gli ultimi file scaricati.",
        "Oppure apri l'icona della <strong>cartella gialla</strong> in basso sullo schermo e clicca su <strong>Download</strong> nel menu a sinistra."
      ]
    },
    {
      title: "Come salvare il file prima di spegnere il computer",
      steps: [
        "<strong>Opzione 1 (Chiavetta USB):</strong> Inserisci la chiavetta, apri la cartella <strong>Download</strong>, clicca con il tasto destro sul file → <em>Copia</em>, apri la chiavetta e fai tasto destro → <em>Incolla</em>.",
        "<strong>Opzione 2 (Via Email):</strong> Entra nella tua email, clicca su <em>Scrivi</em>, inserisci il <strong>tuo stesso indirizzo</strong>, allega il file dalla cartella Download e premi <em>Invia</em>."
      ]
    },
    {
      title: "Come chiudere in sicurezza prima di alzarti",
      steps: [
        "Nella tua email o sui siti di lavoro, clicca sul tuo nome/icona in alto a destra e seleziona <strong>Esci / Disconnetti</strong>.",
        "Ricorda di <strong>togliere la chiavetta USB</strong> dal computer.",
        "Chiudi tutte le finestre del browser cliccando sulla <strong>X</strong> in alto a destra."
      ]
    }
  ],

  // 4. CHECK-LIST PRIMA DI ALZARSI DAL PC
  checklist: [
    "Ho salvato i miei file su chiavetta USB o me li sono inviati via email",
    "Ho fatto Esci (Logout) dalla mia email e dai portali di lavoro",
    "Ho recuperato la mia chiavetta USB e i documenti cartacei"
  ]
};
