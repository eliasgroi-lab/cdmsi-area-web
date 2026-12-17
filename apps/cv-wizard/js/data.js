/* ==========================================================================
   CV WIZARD - CDMSI (Città dei Mestieri della Svizzera italiana)
   Modulo: js/data.js
   Contiene tutti i dati statici, gli elenchi a tendina, le competenze per
   settore, i livelli PEL (A1-C2) e i dati di esempio.
   Facilmente aggiornabile senza toccare la logica dell'applicazione.
   ========================================================================== */

const CV_DATA = {
  // Opzioni Step 1: Permessi di lavoro (contesto svizzero)
  PERMESSI: [
    "Nazionalità Svizzera",
    "Permesso C (Domicilio)",
    "Permesso B (Dimora)",
    "Permesso G (Frontaliere)",
    "Permesso L (Breve durata)",
    "Permesso F / S"
  ],

  // Opzioni Step 1: Patenti e mobilità
  PATENTI: [
    "Patente cat. B, automunito/a",
    "Patente cat. B",
    "Patente muletto (SUVA)",
    "Patente cat. B + Patente muletto SUVA"
  ],

  // Mesi dell'anno per selezione guidata date esperienze (Step 2)
  MONTHS: [
    "",
    "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
    "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
  ],

  // Elenco settori lavorativi (Step 4)
  SECTORS: [
    { id: "generali", label: "Competenze Trasversali (Valide per tutti i lavori)" },
    { id: "ufficio", label: "Ufficio, Amministrazione e Segretariato" },
    { id: "ristorazione", label: "Ristorazione, Cucina e Alberghiero" },
    { id: "vendita", label: "Vendita, Commercio e Cassa" },
    { id: "edilizia", label: "Edilizia, Artigianato e Manutenzione" },
    { id: "logistica", label: "Logistica, Magazzino e Trasporti" },
    { id: "pulizie", label: "Pulizie, Economia Domestica e Lavanderia" },
    { id: "cure", label: "Cure, Assistenza e Socio-Sanitario" }
  ],

  // Competenze suggerite per ciascun settore (Step 4)
  SECTOR_SKILLS: {
    generali: [
      "Organizzazione",
      "Comunicazione",
      "Risoluzione dei problemi",
      "Lavoro di squadra",
      "Puntualità e affidabilità",
      "Flessibilità oraria",
      "Gestione dello stress",
      "Autonomia operativa",
      "Orientamento al cliente"
    ],
    ufficio: [
      "Gestione di progetti",
      "Analisi dei dati",
      "Pacchetto MS Office (Word, Excel)",
      "Gestione agenda e corrispondenza",
      "Accoglienza clienti e centralino",
      "Archiviazione documentale",
      "Fatturazione e bollettini QR",
      "Redazione verbali e lettere"
    ],
    ristorazione: [
      "Norme d'igiene e sicurezza (HACCP)",
      "Servizio ai tavoli e sala",
      "Preparazione linea (Mise en place)",
      "Gestione cassa e comande",
      "Caffetteria e servizio bar",
      "Lavaggio stoviglie e pulizia cucina",
      "Accoglienza e consiglio alla clientela"
    ],
    vendita: [
      "Consulenza e assistenza alla clientela",
      "Gestione cassa e POS",
      "Allestimento scaffali e vetrine",
      "Controllo scadenze e merce",
      "Gestione inventario e magazzino",
      "Ordine e pulizia del punto vendita"
    ],
    edilizia: [
      "Lettura del disegno tecnico",
      "Utilizzo utensili elettrici e manuali",
      "Rispetto norme di sicurezza SUVA",
      "Posa e manutenzione",
      "Lavoro in cantiere in squadra",
      "Manutenzione ordinaria e straordinaria"
    ],
    logistica: [
      "Carico e scarico merci",
      "Controllo bolle di consegna",
      "Preparazione ordini (Picking / Packing)",
      "Gestione magazzino e scorte",
      "Utilizzo transpallet e carrello elevatore",
      "Consegne puntuali"
    ],
    pulizie: [
      "Pulizia uffici, negozi e abitazioni",
      "Sanificazione ambienti e servizi",
      "Utilizzo macchinari professionali",
      "Dosaggio sicuro prodotti detergenti",
      "Stiro e cura della biancheria",
      "Cura dei dettagli e discrezione"
    ],
    cure: [
      "Assistenza nelle attività quotidiane",
      "Ascolto attivo ed empatia",
      "Aiuto nell'igiene e mobilizzazione",
      "Collaborazione con il personale curante",
      "Accompagnamento e animazione",
      "Rispetto della riservatezza"
    ]
  },

  // Suggerimenti lingue comuni per completamento automatico (Step 4)
  COMMON_LANGUAGES: [
    "Italiano",
    "Tedesco",
    "Francese",
    "Inglese",
    "Spagnolo",
    "Portoghese",
    "Albanese",
    "Serbo / Croato / Bosniaco",
    "Arabo",
    "Ucraino",
    "Russo",
    "Turco"
  ],

  // Livelli Portfolio Europeo delle Lingue (PEL)
  PEL_LEVELS: [
    { value: "Madrelingua", label: "Madrelingua" },
    { value: "C2", label: "C2 - Padronanza completa (Livello avanzato)" },
    { value: "C1", label: "C1 - Livello avanzato / Efficace" },
    { value: "B2", label: "B2 - Livello intermedio superiore (Autonomo)" },
    { value: "B1", label: "B1 - Livello intermedio (Soglia)" },
    { value: "A2", label: "A2 - Livello elementare / Sopravvivenza" },
    { value: "A1", label: "A1 - Livello base / Contatto" }
  ],

  // Complemento descrittivo opzionale per il livello linguistico
  LANG_COMPLEMENTS: [
    { value: "", label: "-- Nessuna nota aggiuntiva --" },
    { value: "Madrelingua", label: "Madrelingua" },
    { value: "Ottimo / Fluente", label: "Ottimo / Fluente" },
    { value: "Buono (parlato e scritto)", label: "Buono (parlato e scritto)" },
    { value: "Buono (comprensione e parlato)", label: "Buono (comprensione e parlato)" },
    { value: "Discreto", label: "Discreto" },
    { value: "Scolastico / Base", label: "Scolastico / Base" }
  ],

  // Suggerimenti rapidi Tempo Libero (Step 5)
  HOBBY_SUGGESTIONS: [
    { label: "Sport e aria aperta", text: "Sport e attività all'aria aperta" },
    { label: "Cucina", text: "Cucina" },
    { label: "Lettura", text: "Lettura" },
    { label: "Bricolage", text: "Bricolage e fai-da-te" },
    { label: "Volontariato", text: "Volontariato" },
    { label: "Giardinaggio", text: "Giardinaggio" },
    { label: "Viaggi", text: "Viaggi" }
  ],

  // Stato iniziale vuoto (usato all'avvio e al reset "Nuovo Utente")
  INITIAL_STATE: {
    experiences: [
      {
        meseInizio: "",
        annoInizio: "",
        meseFine: "",
        annoFine: "",
        inCorso: false,
        ruolo: "",
        azienda: "",
        mansioni: ""
      }
    ],
    educations: [
      {
        periodo: "",
        titolo: "",
        istituto: ""
      }
    ],
    skills: ["Organizzazione", "Comunicazione", "Lavoro di squadra"],
    languages: [
      {
        lingua: "Italiano",
        pel: "Madrelingua",
        complemento: ""
      }
    ]
  },

  // Dati di esempio per il pulsante "Carica Esempio"
  DEMO_DATA: {
    fields: {
      nome: "Pupetta",
      cognome: "Costa",
      ruolo: "Capufficio / Responsabile Amministrativa",
      telefono: "079 223 75 80",
      email: "costa@esempio.ch",
      indirizzo: "Viale Stazione 15",
      localita: "6500 Bellinzona",
      nazionalita: "Svizzera",
      permesso: "Nazionalità Svizzera",
      patente: "Patente cat. B, automunito/a",
      linkedin: "",
      tempo_libero: "Escursionismo in Ticino, lettura, volontariato locale"
    },
    experiences: [
      {
        meseInizio: "Gennaio",
        annoInizio: "2021",
        meseFine: "",
        annoFine: "",
        inCorso: true,
        ruolo: "Responsabile ufficio",
        azienda: "The Phone Company, Bellinzona",
        mansioni: "Coordinamento della segreteria, gestione agenda e corrispondenza, accoglienza clientela e fatturazione QR."
      },
      {
        meseInizio: "Marzo",
        annoInizio: "2018",
        meseFine: "Dicembre",
        annoFine: "2020",
        inCorso: false,
        ruolo: "Impiegata amministrativa",
        azienda: "Nod Publishing, Lugano",
        mansioni: "Gestione archivio documentale, supporto alla contabilità e redazione verbali."
      }
    ],
    educations: [
      {
        periodo: "Settembre 2015 – Giugno 2018",
        titolo: "AFC Impiegata di commercio",
        istituto: "Scuola professionale commerciale, Bellinzona"
      }
    ],
    skills: [
      "Gestione di progetti",
      "Analisi dei dati",
      "Comunicazione",
      "Organizzazione",
      "Risoluzione dei problemi",
      "Pacchetto MS Office (Word, Excel)"
    ],
    languages: [
      { lingua: "Italiano", pel: "Madrelingua", complemento: "" },
      { lingua: "Tedesco", pel: "B1", complemento: "Buono (parlato e scritto)" },
      { lingua: "Francese", pel: "B2", complemento: "Ottimo / Fluente" }
    ]
  }
};
