// data.js - Catalogo strumenti di studio
// Prezzi indicativi. Ultimo controllo: 25 dicembre 2026.
// Nessuna chiave o segreto in questo file.

const CHECKED_DATE = "25 dicembre 2026";

const TYPES = [
  "Ripasso a schede",
  "Esercizi",
  "Matematica",
  "Lingue",
  "Appunti",
  "Organizzazione",
  "Aiuto con l'AI"
];

const SUBJECTS = [
  "Tutte le materie",
  "Matematica",
  "Scienze",
  "Lingue",
  "Storia",
  "Programmazione",
  "Altro"
];

const PLATFORMS = [
  "Web", "Windows", "macOS", "Linux", "iOS", "Android", "Chromebook"
];

// priceType: "free" | "freemium" | "paid"
// priceMonthly: prezzo mensile indicativo in euro della versione a pagamento, o null
const TOOLS = [
  {
    id: "anki-desktop", name: "Anki", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "Ripasso con schede e ripetizione spaziata. Molto usato per lingue e medicina. Open source.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis su Windows, macOS, Linux",
    platforms: ["Windows", "macOS", "Linux"],
    freeOffers: "Tutto: schede, algoritmo di ripetizione, plugin, sincronizzazione.",
    locked: "Nessuna funzione a pagamento su desktop. AnkiMobile su iOS costa circa 25 € una tantum.",
    url: "https://apps.ankiweb.net", isFree: true
  },
  {
    id: "ankidroid", name: "AnkiDroid", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "Versione Android di Anki. Ripasso con schede e ripetizione spaziata, anche offline.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Android"],
    freeOffers: "Tutto: schede, ripetizione spaziata, statistiche, sincronizzazione con AnkiWeb.",
    locked: "Nessuna funzione bloccata.",
    url: "https://www.ankidroid.org", isFree: true
  },
  {
    id: "quizlet", name: "Quizlet", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "Schede, test e giochi di ripasso. Grande libreria di set creati dagli utenti.",
    priceType: "freemium", priceMonthly: 8, priceDetail: "Quizlet Plus circa 8 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Creare e studiare schede, alcuni modi di studio.",
    locked: "Quizlet Plus: apprendimento adattivo, offline, nessuna pubblicità, statistiche avanzate.",
    url: "https://quizlet.com", isFree: false
  },
  {
    id: "brainscape", name: "Brainscape", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "Schede con ripetizione spaziata e indice di sicurezza. Marketplace di contenuti.",
    priceType: "freemium", priceMonthly: 10, priceDetail: "Brainscape Pro circa 10 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Creare schede e studiare, ripetizione spaziata base.",
    locked: "Pro: contenuti premium, statistiche avanzate, modalità offline.",
    url: "https://www.brainscape.com", isFree: false
  },
  {
    id: "remnote", name: "RemNote", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "Appunti e schede collegate. Trasforma gli appunti in ripasso automatico.",
    priceType: "freemium", priceMonthly: 8, priceDetail: "RemNote Pro circa 8 €/mese",
    platforms: ["Web", "Windows", "macOS", "iOS", "Android"],
    freeOffers: "Appunti, schede e ripetizione spaziata base.",
    locked: "Pro: sincronizzazione avanzata, AI, esportazioni, supporto prioritario.",
    url: "https://www.remnote.com", isFree: false
  },
  {
    id: "mochi", name: "Mochi", type: "Ripasso a schede", subject: "Tutte le materie",
    description: "App minimalista per schede con ripetizione spaziata. Funziona offline.",
    priceType: "freemium", priceMonthly: 5, priceDetail: "Mochi circa 5 €/mese",
    platforms: ["Web", "Windows", "macOS", "Linux"],
    freeOffers: "Uso locale illimitato, schede e ripetizione spaziata.",
    locked: "Sincronizzazione cloud e backup automatici a pagamento.",
    url: "https://mochi.cards", isFree: false
  },
  {
    id: "khan-academy", name: "Khan Academy", type: "Esercizi", subject: "Tutte le materie",
    description: "Lezioni video ed esercizi gratuiti per matematica, scienze e altro. Avanzamento personalizzato.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Tutto il contenuto educativo, esercizi, video, tracciamento del progresso.",
    locked: "Khanmigo (tutor AI) è a pagamento; il resto è gratuito.",
    url: "https://www.khanacademy.org", isFree: true
  },
  {
    id: "exercism", name: "Exercism", type: "Esercizi", subject: "Programmazione",
    description: "Esercizi di programmazione con mentoraggio gratuito. Molti linguaggi disponibili.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web"],
    freeOffers: "Esercizi, mentoraggio e percorsi completi gratuiti.",
    locked: "Nessuna funzione bloccata.",
    url: "https://exercism.org", isFree: true
  },
  {
    id: "freecodecamp", name: "freeCodeCamp", type: "Esercizi", subject: "Programmazione",
    description: "Certificati gratuiti di programmazione web e data science. Progetti pratici.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web"],
    freeOffers: "Corsi, esercizi, progetti e certificati gratuiti.",
    locked: "Nessuna funzione bloccata.",
    url: "https://www.freecodecamp.org", isFree: true
  },
  {
    id: "brilliant", name: "Brilliant", type: "Esercizi", subject: "Matematica",
    description: "Corsi interattivi di matematica, scienza e informatica. Problemi guidati.",
    priceType: "freemium", priceMonthly: 13, priceDetail: "Brilliant circa 13 €/mese (annuale)",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Alcuni corsi e problemi gratuiti al giorno.",
    locked: "Accesso completo ai corsi, soluzioni e modalità offline a pagamento.",
    url: "https://brilliant.org", isFree: false
  },
  {
    id: "codecademy", name: "Codecademy", type: "Esercizi", subject: "Programmazione",
    description: "Corsi interattivi di programmazione. Esercizi nel browser.",
    priceType: "freemium", priceMonthly: 20, priceDetail: "Codecademy Pro circa 20 €/mese",
    platforms: ["Web"],
    freeOffers: "Corsi base gratuiti e alcuni esercizi.",
    locked: "Pro: progetti, quiz, percorsi di carriera, certificati.",
    url: "https://www.codecademy.com", isFree: false
  },
  {
    id: "geogebra", name: "GeoGebra", type: "Matematica", subject: "Matematica",
    description: "Calcolatrice grafica e geometria dinamica. Ottimo per grafici e costruzioni.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "Windows", "macOS", "Linux", "iOS", "Android", "Chromebook"],
    freeOffers: "Tutte le funzioni principali gratuite.",
    locked: "GeoGebra Classroom (gestione classe) a pagamento per scuole.",
    url: "https://www.geogebra.org", isFree: true
  },
  {
    id: "desmos", name: "Desmos", type: "Matematica", subject: "Matematica",
    description: "Calcolatrice grafica online molto usata a scuola. Semplice e potente.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Calcolatrice grafica, scientifica e geometria gratuiti.",
    locked: "Nessuna funzione bloccata per gli studenti.",
    url: "https://www.desmos.com", isFree: true
  },
  {
    id: "photomath", name: "Photomath", type: "Matematica", subject: "Matematica",
    description: "Risolvi esercizi fotografando il testo. Mostra i passaggi.",
    priceType: "freemium", priceMonthly: 10, priceDetail: "Photomath Plus circa 10 €/mese",
    platforms: ["iOS", "Android"],
    freeOffers: "Soluzione base e passaggi semplici.",
    locked: "Plus: spiegazioni dettagliate, metodi multipli, grafici.",
    url: "https://photomath.com", isFree: false
  },
  {
    id: "symbolab", name: "Symbolab", type: "Matematica", subject: "Matematica",
    description: "Calcolatore simbolico per algebra, calcolo e altro. Mostra i passaggi.",
    priceType: "freemium", priceMonthly: 6, priceDetail: "Symbolab circa 6 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Calcoli base gratuiti.",
    locked: "Passaggi completi, grafici e cronologia a pagamento.",
    url: "https://www.symbolab.com", isFree: false
  },
  {
    id: "wolfram-alpha", name: "Wolfram Alpha", type: "Matematica", subject: "Matematica",
    description: "Motore di conoscenza computazionale. Risolve problemi di matematica e scienze.",
    priceType: "freemium", priceMonthly: 7, priceDetail: "Wolfram Alpha Pro circa 7 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Risposte base gratuite.",
    locked: "Pro: passaggi dettagliati, input esteso, grafici avanzati.",
    url: "https://www.wolframalpha.com", isFree: false
  },
  {
    id: "mathway", name: "Mathway", type: "Matematica", subject: "Matematica",
    description: "Risolutore di matematica con molti argomenti. Mostra i passaggi a pagamento.",
    priceType: "freemium", priceMonthly: 10, priceDetail: "Mathway circa 10 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Risposta finale gratuita.",
    locked: "Passaggi dettagliati a pagamento.",
    url: "https://www.mathway.com", isFree: false
  },
  {
    id: "duolingo", name: "Duolingo", type: "Lingue", subject: "Lingue",
    description: "App per imparare le lingue con lezioni brevi e gamificate.",
    priceType: "freemium", priceMonthly: 7, priceDetail: "Super Duolingo circa 7 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Lezioni complete con pubblicità.",
    locked: "Super: nessuna pubblicità, vite illimitate, ripasso degli errori.",
    url: "https://www.duolingo.com", isFree: false
  },
  {
    id: "memrise", name: "Memrise", type: "Lingue", subject: "Lingue",
    description: "Vocabolario e frasi con video di madrelingua. Ripetizione spaziata.",
    priceType: "freemium", priceMonthly: 8.5, priceDetail: "Memrise Pro circa 8,50 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Alcuni corsi e ripasso base.",
    locked: "Pro: tutti i corsi, modalità offline, video, statistiche.",
    url: "https://www.memrise.com", isFree: false
  },
  {
    id: "busuu", name: "Busuu", type: "Lingue", subject: "Lingue",
    description: "Corsi di lingua con esercizi e correzione da madrelingua.",
    priceType: "freemium", priceMonthly: 7, priceDetail: "Busuu Premium circa 7 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Lezioni base gratuite.",
    locked: "Premium: grammatica, vocabolario, certificati, offline.",
    url: "https://www.busuu.com", isFree: false
  },
  {
    id: "hellotalk", name: "HelloTalk", type: "Lingue", subject: "Lingue",
    description: "Scambia messaggi con madrelingua per praticare una lingua.",
    priceType: "freemium", priceMonthly: 7, priceDetail: "HelloTalk VIP circa 7 €/mese",
    platforms: ["iOS", "Android"],
    freeOffers: "Chat base e correzioni.",
    locked: "VIP: traduzione illimitata, nessuna pubblicità, più lingue.",
    url: "https://www.hellotalk.com", isFree: false
  },
  {
    id: "tandem", name: "Tandem", type: "Lingue", subject: "Lingue",
    description: "Trova partner linguistici per conversare e migliorare.",
    priceType: "freemium", priceMonthly: 7, priceDetail: "Tandem Pro circa 7 €/mese",
    platforms: ["iOS", "Android"],
    freeOffers: "Ricerca partner e chat base.",
    locked: "Pro: filtri avanzati, traduzione, nessuna pubblicità.",
    url: "https://tandem.net", isFree: false
  },
  {
    id: "obsidian", name: "Obsidian", type: "Appunti", subject: "Tutte le materie",
    description: "Appunti in Markdown con link tra note. Vault locale, molto personalizzabile.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis per uso personale",
    platforms: ["Windows", "macOS", "Linux", "iOS", "Android"],
    freeOffers: "Editor, link, grafo, plugin community gratuiti.",
    locked: "Sync e Publish sono servizi a pagamento (circa 5-10 €/mese).",
    url: "https://obsidian.md", isFree: true
  },
  {
    id: "notion", name: "Notion", type: "Appunti", subject: "Tutte le materie",
    description: "Workspace per note, database e progetti. Molto flessibile.",
    priceType: "freemium", priceMonthly: 10, priceDetail: "Notion Plus circa 10 €/mese",
    platforms: ["Web", "Windows", "macOS", "iOS", "Android"],
    freeOffers: "Piano gratuito generoso per uso personale.",
    locked: "Plus: file illimitati, cronologia versioni, ospiti illimitati.",
    url: "https://www.notion.so", isFree: false
  },
  {
    id: "onenote", name: "OneNote", type: "Appunti", subject: "Tutte le materie",
    description: "Appunti digitali di Microsoft. Integrazione con Office.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "Windows", "macOS", "iOS", "Android"],
    freeOffers: "Appunti, sezioni, disegno, sincronizzazione.",
    locked: "Nessuna funzione bloccata per gli studenti.",
    url: "https://www.onenote.com", isFree: true
  },
  {
    id: "google-keep", name: "Google Keep", type: "Appunti", subject: "Tutte le materie",
    description: "Note rapide, liste e promemoria. Sincronizzazione con Google.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Note, etichette, promemoria, collaborazione.",
    locked: "Nessuna funzione bloccata.",
    url: "https://keep.google.com", isFree: true
  },
  {
    id: "evernote", name: "Evernote", type: "Appunti", subject: "Tutte le materie",
    description: "Appunti con web clipper e ricerca avanzata. Storico e consolidato.",
    priceType: "freemium", priceMonthly: 8, priceDetail: "Evernote Personal circa 8 €/mese",
    platforms: ["Web", "Windows", "macOS", "iOS", "Android"],
    freeOffers: "Note base con limiti di dispositivi e upload.",
    locked: "Personal: più dispositivi, upload maggiori, ricerca offline.",
    url: "https://evernote.com", isFree: false
  },
  {
    id: "joplin", name: "Joplin", type: "Appunti", subject: "Tutte le materie",
    description: "App per appunti open source. Importa da Evernote. Sincronizzazione a scelta.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Windows", "macOS", "Linux", "iOS", "Android"],
    freeOffers: "Tutto: note, markdown, tag, sincronizzazione con cloud a scelta.",
    locked: "Joplin Cloud (sync gestito) a pagamento, opzionale.",
    url: "https://joplinapp.org", isFree: true
  },
  {
    id: "trello", name: "Trello", type: "Organizzazione", subject: "Tutte le materie",
    description: "Bacheche Kanban per organizzare compiti e progetti. Semplice e visivo.",
    priceType: "freemium", priceMonthly: 5, priceDetail: "Trello Premium circa 5 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Bacheche, liste e schede illimitate base.",
    locked: "Premium: viste multiple, automazioni, dashboard.",
    url: "https://trello.com", isFree: false
  },
  {
    id: "todoist", name: "Todoist", type: "Organizzazione", subject: "Tutte le materie",
    description: "Gestore di attività con progetti, etichette e promemoria.",
    priceType: "freemium", priceMonthly: 4, priceDetail: "Todoist Pro circa 4 €/mese",
    platforms: ["Web", "Windows", "macOS", "iOS", "Android", "Linux"],
    freeOffers: "Fino a 5 progetti e attività base.",
    locked: "Pro: progetti illimitati, promemoria, etichette, filtri.",
    url: "https://todoist.com", isFree: false
  },
  {
    id: "google-calendar", name: "Google Calendar", type: "Organizzazione", subject: "Tutte le materie",
    description: "Calendario con eventi, promemoria e condivisione. Integrazione Gmail.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Calendari, eventi, promemoria, condivisione.",
    locked: "Nessuna funzione bloccata.",
    url: "https://calendar.google.com", isFree: true
  },
  {
    id: "forest", name: "Forest", type: "Organizzazione", subject: "Tutte le materie",
    description: "App per concentrarsi: pianta un albero virtuale mentre studi.",
    priceType: "paid", priceMonthly: null, priceDetail: "Circa 2 € una tantum (iOS/Android)",
    platforms: ["iOS", "Android"],
    freeOffers: "Versione web gratuita limitata.",
    locked: "App completa a pagamento una tantum.",
    url: "https://www.forestapp.cc", isFree: false
  },
  {
    id: "pomofocus", name: "Pomofocus", type: "Organizzazione", subject: "Tutte le materie",
    description: "Timer Pomodoro nel browser. Semplice e senza account.",
    priceType: "free", priceMonthly: null, priceDetail: "Gratis",
    platforms: ["Web"],
    freeOffers: "Timer Pomodoro, attività, statistiche base.",
    locked: "Nessuna funzione bloccata.",
    url: "https://pomofocus.io", isFree: true
  },
  {
    id: "chatgpt", name: "ChatGPT", type: "Aiuto con l'AI", subject: "Tutte le materie",
    description: "Assistente AI per spiegazioni, riassunti e esercizi. Versione gratuita disponibile.",
    priceType: "freemium", priceMonthly: 20, priceDetail: "ChatGPT Plus circa 20 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Chat base con modello gratuito e limiti di utilizzo.",
    locked: "Plus: modello avanzato, più messaggi, strumenti e memoria.",
    url: "https://chat.openai.com", isFree: false
  },
  {
    id: "claude", name: "Claude", type: "Aiuto con l'AI", subject: "Tutte le materie",
    description: "Assistente AI per ragionamento, scrittura e analisi di testi.",
    priceType: "freemium", priceMonthly: 20, priceDetail: "Claude Pro circa 20 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Chat base con limiti giornalieri.",
    locked: "Pro: più messaggi, modelli avanzati, progetti.",
    url: "https://claude.ai", isFree: false
  },
  {
    id: "gemini", name: "Gemini", type: "Aiuto con l'AI", subject: "Tutte le materie",
    description: "Assistente AI di Google. Integrato con i servizi Google.",
    priceType: "freemium", priceMonthly: 20, priceDetail: "Gemini Advanced circa 20 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Chat base gratuita.",
    locked: "Advanced: modello più potente, integrazione profonda con Google.",
    url: "https://gemini.google.com", isFree: false
  },
  {
    id: "perplexity", name: "Perplexity", type: "Aiuto con l'AI", subject: "Tutte le materie",
    description: "Motore di ricerca con AI. Risposte con fonti citate.",
    priceType: "freemium", priceMonthly: 20, priceDetail: "Perplexity Pro circa 20 €/mese",
    platforms: ["Web", "iOS", "Android"],
    freeOffers: "Ricerche base gratuite.",
    locked: "Pro: ricerche illimitate, modelli avanzati, upload file.",
    url: "https://www.perplexity.ai", isFree: false
  },
  {
    id: "khanmigo", name: "Khanmigo", type: "Aiuto con l'AI", subject: "Tutte le materie",
    description: "Tutor AI di Khan Academy. Guida senza dare la risposta direttamente.",
    priceType: "paid", priceMonthly: 4, priceDetail: "Circa 4 €/mese (donazione)",
    platforms: ["Web"],
    freeOffers: "Accesso limitato in alcune scuole.",
    locked: "Accesso completo a pagamento (donazione).",
    url: "https://www.khanacademy.org/khanmigo", isFree: false
  }
];
