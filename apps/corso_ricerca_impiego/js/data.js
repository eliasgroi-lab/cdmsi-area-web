/* ==========================================================================
   CORSO BASE RICERCA IMPIEGO - CDMSI (Ticino)
   File: apps/corso_ricerca_impiego/js/data.js
   Contiene tutti i testi, i 4 moduli, le domande, i permessi CH e i link.
   Modificabile in autonomia senza toccare la logica dell'app.
   ========================================================================== */

const CORSO_DATA = {
  config: {
    appTitle: "Cercare lavoro in Ticino: le basi in 15 minuti",
    appSubtitle: "Percorso gratuito e autonomo. Scegli un modulo oppure falli tutti e 4.",
    homeUrl: "../../index.html",
    logoPath: "../../assets/CM_logo-uff_vuoto.png",
    agenziePdfPath: "assets/agenzie-collocamento.pdf",
    eventbriteUrl: "https://www.eventbrite.com/cc/corsi-e-atelier-4390573/",
    cdmsiAgendaUrl: "https://www.cittadeimestieri.ti.ch/lagenda",
    sportello: {
      titolo: "Sportello «Trovare lavoro» – Città dei mestieri",
      descrizione: "Consulenza gratuita, accesso libero e senza appuntamento. Porta con te il tuo CV o le tue domande.",
      orari: [
        "Lunedì – Giovedì: 12:00 – 18:00",
        "Venerdì: 10:00 – 16:00",
        "Sabato: 09:00 – 12:00"
      ]
    }
  },

  /* ========================================================================
     I 4 MODULI INDIPENDENTI (3-4 minuti ciascuno)
     ======================================================================== */
  modules: [
    {
      id: "strategia",
      number: 1,
      title: "Strategia e mercato in Ticino",
      shortTitle: "1. Strategia",
      duration: "3–4 min",
      summary: "Come funziona il lavoro in Ticino, dove cercare davvero e come organizzarti.",
      atelierSuggested: "Atelier «Strategie di ricerca d'impiego»",
      homepageToolHint: "Dopo questo modulo, organizza la tua settimana e prepara una lista di aziende locali da contattare.",
      intro: {
        headline: "Prima di mandare CV, guarda bene come funziona il Ticino",
        points: [
          "Circa l'85% delle aziende in Ticino sono piccole e medie imprese (PMI): contano molto il passaparola, il contatto diretto e farsi vedere di persona.",
          "Circa 7 posti di lavoro su 10 non vengono pubblicati online: spesso le aziende cercano tramite conoscenze o candidature spontanee.",
          "Alcuni settori dipendono molto dalla stagione (es. ristorazione e turismo nel Locarnese in estate): muoversi in anticipo fa la differenza."
        ]
      },
      questions: [
        {
          scenario: "Vuoi trovare lavoro in una piccola azienda del tuo territorio (commercio, artigianato, ristorazione o ufficio).",
          question: "Qual è la strategia più efficace in Ticino?",
          options: [
            {
              text: "Rispondere solo agli annunci pubblicati sui grandi siti internet.",
              correct: false,
              feedback: "Non basta. Solo una parte dei posti finisce sui siti di annunci. Nelle PMI ticinesi molte assunzioni nascono da contatti diretti e candidature spontanee."
            },
            {
              text: "Unire annunci online, candidature spontanee, passaparola e visite di persona nelle aziende.",
              correct: true,
              feedback: "Esatto! In Ticino circa l'85% delle imprese sono PMI: farti vedere con un CV pulito, attivare i tuoi contatti e cercare in modo attivo moltiplica le occasioni."
            },
            {
              text: "Inviare lo stesso identico CV a 100 aziende a caso via e-mail.",
              correct: false,
              feedback: "Mandare candidature a pioggia funziona poco. Meglio scegliere 10 aziende adatte a te e contattarle in modo mirato e curato."
            }
          ]
        },
        {
          scenario: "Cerchi lavoro nella ristorazione o negli alberghi nella zona di Locarno e Ascona.",
          question: "Qual è il momento migliore per iniziare a contattare le strutture per la stagione estiva?",
          options: [
            {
              text: "A giugno, quando i locali sono già pieni di turisti.",
              correct: false,
              feedback: "A giugno molte squadre sono già al completo. Nei lavori stagionali bisogna anticipare i tempi."
            },
            {
              text: "Già tra gennaio e marzo, prima che la stagione parta.",
              correct: true,
              feedback: "Giusto! Il mercato ticinese ha una forte stagionalità. Contattare le aziende con anticipo ti mette davanti a chi si muove all'ultimo minuto."
            },
            {
              text: "Non serve muoversi prima: basta aspettare che qualcuno si licenzi.",
              correct: false,
              feedback: "Aspettare in modo passivo riduce molto le possibilità. Essere proattivi è una delle qualità più apprezzate dai datori di lavoro."
            }
          ]
        },
        {
          scenario: "Stai preparando la tua ricerca e ti chiedi quali punti di forza mettere in luce.",
          question: "Cosa cercano davvero le aziende oltre ai diplomi?",
          options: [
            {
              text: "Solo i titoli di studio più alti: il resto non conta.",
              correct: false,
              feedback: "I diplomi aiutano, ma da soli non bastano. Le aziende guardano molto anche a come lavori e come ti comporti ogni giorno."
            },
            {
              text: "Il mix tra ciò che sai (conoscenze), ciò che sai fare (pratica) e come sei (affidabilità, attitudine, voglia di fare).",
              correct: true,
              feedback: "Perfetto! Credere nelle tue capacità e mostrare proattività, precisione e affidabilità fa spesso la differenza tra due candidati."
            },
            {
              text: "Che il candidato accetti qualsiasi lavoro senza fare domande.",
              correct: false,
              feedback: "Un candidato che conosce il proprio valore e sa cosa può offrire trasmette molta più fiducia e serietà."
            }
          ]
        }
      ],
      takeaways: [
        "Cercare lavoro è un lavoro: dedica ore fisse ogni settimana alla tua ricerca.",
        "Non fermarti agli annunci online: usa passaparola, agenzie e visite dirette nelle PMI locali.",
        "Punta sui tuoi punti di forza (sapere, saper fare, saper essere) e muoviti in anticipo nei settori stagionali."
      ]
    },

    {
      id: "cv",
      number: 2,
      title: "Il Curriculum Vitae e il dossier",
      shortTitle: "2. CV e Dossier",
      duration: "3–4 min",
      summary: "Come scrivere un CV chiaro, cosa allegare in Svizzera e quando conta la carta o il digitale.",
      atelierSuggested: "Atelier «Il Curriculum Vitae»",
      homepageToolHint: "Usa subito lo strumento «CV Wizard» presente nella homepage dell'Area Web per creare o sistemare il tuo CV.",
      intro: {
        headline: "Il CV non serve a farti assumere subito: serve a ottenere il colloquio",
        points: [
          "Un selezionatore guarda un CV per pochi secondi la prima volta: deve essere ordinato, senza errori e lungo 1 o 2 pagine al massimo.",
          "In Svizzera il dossier di candidatura completo include: CV, lettera di motivazione, attestati di lavoro e diplomi/certificati.",
          "Se ti candidi in una grande azienda su un portale web usa una grafica semplice (leggibile dai software automatici ATS). Per una piccola azienda locale, un CV pulito anche stampato su carta resta molto utile."
        ]
      },
      questions: [
        {
          scenario: "Devi inviare la tua candidatura completa a un'azienda in Ticino.",
          question: "Quali documenti fanno parte di un dossier di candidatura completo in Svizzera?",
          options: [
            {
              text: "Solo il Curriculum Vitae, il resto non si usa mai.",
              correct: false,
              feedback: "In Svizzera il solo CV spesso non basta, soprattutto quando rispondi a un annuncio completo."
            },
            {
              text: "CV, lettera di motivazione, attestati di lavoro precedenti e copie di diplomi o certificati utili.",
              correct: true,
              feedback: "Esatto! In Svizzera gli attestati di lavoro sono molto importanti perché confermano le tue esperienze e il tuo modo di lavorare."
            },
            {
              text: "CV, certificato medico e estratto del casellario giudiziale per ogni candidatura.",
              correct: false,
              feedback: "Attenzione: casellario giudiziale o certificati di salute si allegano solo se l'annuncio li chiede in modo esplicito."
            }
          ]
        },
        {
          scenario: "Stai scrivendo la tua ultima esperienza lavorativa nel CV (es. addetto vendite, operaio, aiuto cucina o impiegato).",
          question: "Quale descrizione convince di più chi legge il tuo CV?",
          options: [
            {
              text: "«Lavoravo in negozio e facevo un po' di tutto secondo le necessità».",
              correct: false,
              feedback: "Troppo vago. Chi legge non capisce quali compiti precisi sai svolgere da solo."
            },
            {
              text: "«Gestione cassa, rifornimento scaffali, accoglienza fino a 80 clienti al giorno e chiusura contabile giornaliera».",
              correct: true,
              feedback: "Ottimo! Descrivere compiti concreti e numeri reali fa capire subito cosa sai fare davvero e quale valore porti."
            },
            {
              text: "«Persona solare, dinamica e volenterosa con tanta passione».",
              correct: false,
              feedback: "Queste sono frasi generiche che scrivono tutti. Nel CV prima vengono i fatti concreti e le mansioni svolte."
            }
          ]
        },
        {
          scenario: "Devi caricare il tuo CV sul sito internet di una grande azienda (banca, grande distribuzione, ente pubblico).",
          question: "Quale formato grafico è meglio scegliere?",
          options: [
            {
              text: "Un CV pieno di grafici colorati, colonne complesse e icone al posto delle parole.",
              correct: false,
              feedback: "Rischioso! Molte grandi aziende usano programmi automatici (ATS) che leggono male tabelle e grafiche complesse, rischiando di scartare il tuo CV."
            },
            {
              text: "Un CV pulito, ordinato, in PDF, con titoli chiari e le stesse parole chiave usate nell'annuncio.",
              correct: true,
              feedback: "Perfetto! Un layout lineare aiuta sia i programmi automatici (ATS) sia l'occhio del selezionatore. E se consegni a mano in una piccola PMI, portalo stampato in modo pulito e senza pieghe."
            },
            {
              text: "Una fotografia del CV fatta con il telefono cellulare.",
              correct: false,
              feedback: "Mai inviare foto di fogli di carta: il file risulta illeggibile e poco professionale. Usa sempre un file PDF ordinato."
            }
          ]
        }
      ],
      takeaways: [
        "Personalizza il CV per il lavoro che cerchi e controlla bene date e ortografia.",
        "Scrivi compiti precisi e risultati concreti, non frasi generiche.",
        "Tieni pronti in ordine i tuoi attestati di lavoro e diplomi in formato PDF."
      ]
    },

    {
      id: "lettera",
      number: 3,
      title: "La lettera di motivazione",
      shortTitle: "3. Lettera",
      duration: "3–4 min",
      summary: "Come presentarti bene, rispondere a un annuncio e spiegare perché dovrebbero scegliere te.",
      atelierSuggested: "Atelier «La lettera di candidatura»",
      homepageToolHint: "Usa lo strumento di scrittura e-mail di candidatura nella homepage dell'Area Web per impostare il tuo messaggio.",
      intro: {
        headline: "La lettera spiega PERCHÉ scrivi a quell'azienda e COSA puoi offrire",
        points: [
          "Non ripetere tutto il CV: usa la lettera per collegare la tua esperienza ai bisogni concreti di quell'azienda.",
          "Sposta l'attenzione da «quello che serve a me» a «come posso aiutare la vostra azienda».",
          "Segui uno schema semplice in 4 passi (AIDA): attira l'Attenzione, crea Interesse, mostra il valore per loro (Desiderio) e proponi un colloquio (Azione)."
        ]
      },
      questions: [
        {
          scenario: "Stai scrivendo le prime righe della tua lettera per una ditta locale che cerca un nuovo collaboratore.",
          question: "Quale frase funziona meglio?",
          options: [
            {
              text: "«Ho bisogno urgente di trovare un impiego vicino a casa e questo posto mi farebbe crescere molto».",
              correct: false,
              feedback: "Questa frase parla solo dei tuoi bisogni. L'azienda, prima di tutto, vuole capire come puoi aiutarla nel lavoro di tutti i giorni."
            },
            {
              text: "«Con 5 anni di esperienza nel settore e precisione nell'organizzazione del magazzino, posso aiutare il vostro team a gestire le consegne in modo rapido e ordinato».",
              correct: true,
              feedback: "Bravissimo! Parli in modo concreto del contributo che porti all'azienda e fai venire voglia di incontrarti."
            },
            {
              text: "«Spettabile ditta, sono un lavoratore motivato e flessibile, allego il mio CV».",
              correct: false,
              feedback: "Troppo generico: sembra una lettera copia-incolla uguale per tutti. Personalizza sempre almeno 2 o 3 righe."
            }
          ]
        },
        {
          scenario: "Trovi un annuncio di lavoro molto chiaro che elenca 4 requisiti precisi (es. patente B, disponibilità a turni, conoscenza base del tedesco, esperienza nel settore).",
          question: "Come imposti la tua lettera di risposta?",
          options: [
            {
              text: "Leggo con attenzione i requisiti e spiego brevemente come rispondo ai punti richiesti.",
              correct: true,
              feedback: "Esatto! Rispondere punto per punto ai requisiti importanti fa risparmiare tempo a chi seleziona e dimostra attenzione."
            },
            {
              text: "Ignoro i requisiti dell'annuncio e racconto tutta la mia storia scolastica.",
              correct: false,
              feedback: "Se chi seleziona non trova subito i requisiti richiesti, passa al candidato successivo."
            },
            {
              text: "Scrivo 2 pagine lunghe per far vedere che ho tante cose da dire.",
              correct: false,
              feedback: "La lettera di motivazione deve stare sempre in 1 sola pagina (o in una breve e-mail chiara). La sintesi vince sempre."
            }
          ]
        },
        {
          scenario: "Devi concludere la lettera o l'e-mail di candidatura prima di firmare.",
          question: "Qual è la chiusura più efficace?",
          options: [
            {
              text: "«Spero che vogliate darmi una possibilità, grazie mille».",
              correct: false,
              feedback: "È una chiusura un po' passiva. Mostra invece sicurezza tranquilla e interesse concreto."
            },
            {
              text: "«Resto volentieri a disposizione per un colloquio conoscitivo e per presentarvi di persona la mia motivazione. Cordiali saluti».",
              correct: true,
              feedback: "Perfetto! È professionale, chiara e invita in modo naturale al passo successivo: il colloquio."
            },
            {
              text: "Non scrivere nessuna frase finale e mettere solo nome e telefono.",
              correct: false,
              feedback: "Una buona chiusura lascia un'impressione curata e dimostra educazione professionale."
            }
          ]
        }
      ],
      takeaways: [
        "Massimo 1 pagina (o un'e-mail breve e ben divisa in paragrafi).",
        "Niente lettere copia-incolla: cita sempre l'azienda e i requisiti dell'annuncio.",
        "Spiega che problemi risolvi e che valore porti, poi proponi un colloquio."
      ]
    },

    {
      id: "colloquio",
      number: 4,
      title: "Il colloquio di lavoro",
      shortTitle: "4. Colloquio",
      duration: "3–4 min",
      summary: "Come prepararti prima, presentarti in 60 secondi, rispondere bene e fare domande utili.",
      atelierSuggested: "Atelier «Il colloquio di lavoro»",
      homepageToolHint: "Prima di un colloquio reale, puoi allenarti con un consulente allo sportello «Trovare lavoro».",
      intro: {
        headline: "Il colloquio è un incontro a due: loro valutano te, tu valuti l'azienda",
        points: [
          "Prima di andare, raccogli informazioni sull'azienda (cosa fa, dove si trova, chi sono i clienti) e rileggi bene il tuo CV.",
          "Prepara una presentazione chiara di 60 secondi: chi sei, cosa sai fare bene e perché ti interessa quel posto.",
          "Quando ti chiedono esempi del passato, rispondi in 3 passi ordinati: Qual era la situazione → Cosa hai fatto tu → Qual è stato il risultato."
        ]
      },
      questions: [
        {
          scenario: "Il colloquio inizia e il selezionatore ti dice: «Mi parli un po' di lei».",
          question: "Come conviene rispondere?",
          options: [
            {
              text: "Raccontare tutta la propria vita privata e familiare per 10 minuti.",
              correct: false,
              feedback: "Troppo lungo e fuori tema. Il selezionatore vuole capire velocemente il tuo percorso professionale."
            },
            {
              text: "Fare una presentazione di circa 60 secondi: chi sei professionalmente, le tue esperienze più utili e perché quel lavoro ti interessa.",
              correct: true,
              feedback: "Esatto! È il cosiddetto «Elevator Pitch»: breve, semplice, concreto e collegato al posto per cui ti candidi."
            },
            {
              text: "Rispondere: «È già tutto scritto nel mio CV, lo legga pure».",
              correct: false,
              feedback: "Risposta chiusa che trasmette poca disponibilità. Il colloquio serve proprio a sentire come ti racconti dal vivo."
            }
          ]
        },
        {
          scenario: "Durante il colloquio ti chiedono: «Perché ha lasciato il suo ultimo lavoro?» (e in realtà non andavi d'accordo con il tuo ex capo).",
          question: "Qual è l'atteggiamento più intelligente?",
          options: [
            {
              text: "Spiegare in modo calmo e professionale che cercavi nuove sfide o un ambiente più adatto alle tue competenze, senza parlare male di nessuno.",
              correct: true,
              feedback: "Perfetto! Parlare male di ex capi o ex colleghi mette subito in allarme chi assume. Mantieni sempre un tono positivo e orientato al futuro."
            },
            {
              text: "Sfogarti e raccontare tutti i difetti del vecchio datore di lavoro.",
              correct: false,
              feedback: "Errore molto comune da evitare: chi ti ascolta penserà che un giorno potresti parlare allo stesso modo anche della sua azienda."
            },
            {
              text: "Inventare una scusa falsa che poi si può scoprire facilmente.",
              correct: false,
              feedback: "Mai mentire al colloquio: in Ticino il mercato è piccolo e le referenze vengono spesso verificate."
            }
          ]
        },
        {
          scenario: "Siamo alla fine del colloquio. Il selezionatore chiede: «Ha qualche domanda da farci?».",
          question: "Qual è la mossa vincente?",
          options: [
            {
              text: "Dire: «No, nessuna domanda, tutto chiaro» e alzarsi subito.",
              correct: false,
              feedback: "Così perdi un'ottima occasione per mostrare interesse reale verso il lavoro."
            },
            {
              text: "Fare 1 o 2 domande concrete, ad esempio com'è composta la squadra, quali sono i compiti dei primi mesi o i prossimi passi della selezione.",
              correct: true,
              feedback: "Ottima scelta! Fare domande intelligenti alla fine dimostra motivazione, serietà e lascia un ricordo molto positivo."
            },
            {
              text: "Chiedere subito quanti giorni di vacanza ci sono e se si può uscire prima il venerdì.",
              correct: false,
              feedback: "Al primo colloquio conviene concentrarsi prima sul ruolo, sulla squadra e sui compiti; i dettagli contrattuali arrivano nel momento giusto."
            }
          ]
        }
      ],
      takeaways: [
        "Informati sull'azienda prima dell'incontro e rileggi bene le date del tuo CV.",
        "Racconta esempi reali in modo ordinato: Situazione → Cosa ho fatto io → Risultato.",
        "Evita lamentele su ex capi/colleghi e prepara sempre 2 domande finali per chi seleziona."
      ]
    }
  ],

  /* ========================================================================
     SCHEDA RAPIDA: PERMESSI DI LAVORO IN SVIZZERA
     ======================================================================== */
  permits: {
    title: "Permessi di lavoro in Svizzera: guida rapida",
    intro: "In Svizzera indicare in modo chiaro il proprio permesso nel CV (nei dati personali) aiuta subito le aziende a capire la tua situazione. Ecco i permessi più comuni:",
    tipCv: "Consiglio pratico per il CV: se hai un permesso B o C, scrivilo chiaramente vicino alla nazionalità (es. «Permesso C» oppure «Permesso B – libero accesso al mercato del lavoro»).",
    items: [
      {
        code: "C",
        name: "Permesso C (Domicilio)",
        who: "Soggiorno a tempo indeterminato in Svizzera.",
        work: "Accesso completamente libero al mercato del lavoro. Puoi cambiare datore di lavoro, cantone o metterti in proprio senza autorizzazioni speciali."
      },
      {
        code: "B",
        name: "Permesso B (Dimora)",
        who: "Residenza in Svizzera (di solito valido 5 anni per cittadini UE/AELS o 1 anno rinnovabile per altri Stati).",
        work: "Permette di lavorare. Per cittadini UE/AELS e familiari con diritto di lavoro l'accesso è libero; in altri casi può essere legato al datore di lavoro o al cantone (verifica cosa è scritto sul tesserino)."
      },
      {
        code: "L",
        name: "Permesso L (Dimora breve)",
        who: "Soggiorno di breve durata, di solito inferiore a 1 anno (spesso per contratti a tempo determinato o stagionali).",
        work: "Legato alla durata del contratto di lavoro. In caso di cambio lavoro è importante verificare se serve un aggiornamento presso l'Ufficio della migrazione."
      },
      {
        code: "G",
        name: "Permesso G (Frontalieri)",
        who: "Persone che vivono all'estero (es. in Italia) e lavorano in Svizzera rientrando almeno una volta alla settimana.",
        work: "Permette di lavorare in Svizzera. Per il rilascio iniziale serve un contratto di lavoro svizzero; il datore di lavoro conosce bene la procedura."
      },
      {
        code: "F / S",
        name: "Permessi F (Ammissione provvisoria) e S (Protezione)",
        who: "Statuti di soggiorno specifici regolati dalla Confederazione.",
        work: "Permettono di lavorare in Svizzera. L'inizio dell'attività lavorativa va semplicemente notificato dal datore di lavoro (o tramite l'autorità cantonale competente) in modo rapido e gratuito."
      }
    ],
    disclaimer: "Nota: per situazioni personali particolari o dubbi specifici sul proprio permesso, chiedi sempre conferma all'Ufficio della migrazione del Canton Ticino o allo sportello della Città dei mestieri."
  },

  /* ========================================================================
     SCHEDA RAPIDA: AGENZIE DI COLLOCAMENTO PRIVATO (PDF)
     ======================================================================== */
  agenzie: {
    title: "Agenzie di collocamento privato in Ticino",
    description: "Le agenzie interinali e di collocamento privato possono aiutarti a trovare lavori temporanei o fissi, soprattutto nei settori industria, logistica, edilizia, amministrazione e ristorazione.",
    tips: [
      "L'iscrizione presso un'agenzia di collocamento è sempre gratuita per chi cerca lavoro.",
      "Prepara un CV aggiornato e i tuoi attestati prima di contattarle o passare in filiale.",
      "Fatti ricordare con educazione: una telefonata o un passaggio ogni 2–3 settimane mostra che sei davvero attivo."
    ],
    buttonLabel: "Apri l'elenco delle agenzie in Ticino (PDF)"
  }
};