## Limiti del prototipo e sviluppi futuri

Il prototipo realizzato consente di implementare le principali funzionalità necessarie alla gestione di una biblioteca digitale, quali la consultazione del catalogo, la vetrina dei libri in evidenza, la gestione dei prestiti e delle prenotazioni, la raccolta delle recensioni e un pannello dedicato al personale bibliotecario. Tuttavia, l'applicazione presenta alcuni limiti sia dal punto di vista funzionale sia sotto il profilo dell'ottimizzazione, della sicurezza e della scalabilità.

Le funzionalità implementate sono state progettate principalmente con l'obiettivo di dimostrare il funzionamento dell'architettura e dei principali flussi applicativi. Di conseguenza, alcuni aspetti rilevanti per un contesto di produzione reale possono essere ulteriormente sviluppati.

### Sviluppi futuri

Tra i possibili sviluppi futuri rientra il miglioramento della gestione dei contenuti e dell'esperienza utente. Sebbene ricerca testuale, filtro per categoria e ordinamento principale del catalogo avvengano già lato backend tramite Prisma, sarebbe utile introdurre un sistema di **paginazione lato server** per i libri, per le recensioni e per le tabelle delle varie sezioni nel pannello bibliotecario, così da mantenere prestazioni elevate anche con cataloghi estesi. A questo potrebbe essere affiancato un sistema di **filtri e ricerca più avanzato** nella dashboard amministrativa e un filtro sulle recensioni basato sulla valutazione in stelle.

Un'altra possibile evoluzione riguarda la possibilità per gli utenti di **salvare i libri tra i preferiti**, creando una lista personale dalla quale ritrovare rapidamente i titoli di interesse e procedere successivamente alla relativa prenotazione.

Dal punto di vista della comunicazione, potrebbe essere implementato un sistema di **invio di email transazionali**, ad esempio attraverso **Resend**, per notificare agli utenti l'approvazione di una prenotazione, la disponibilità al ritiro o l'avvicinarsi della scadenza di un prestito.

Per rendere l'applicazione maggiormente accessibile a un pubblico internazionale, sarebbe inoltre possibile introdurre il **supporto multilingua** (inizialmente italiano e inglese), organizzando le traduzioni tramite file YAML per separare i testi dalla logica dei componenti.

Sul piano dell'interfaccia grafica, oltre alla sostituzione dell'attuale icona **Lucide React** usata per il logo con un marchio grafico personalizzato, sarebbe opportuno sostituire le attuali finestre di conferma basate sul metodo nativo `confirm()` con **modali personalizzati**, maggiormente coerenti con il design dell'applicazione.

### Gestione delle immagini e degli asset (Supabase Storage)

Attualmente il campo `coverImagePath` consente di associare una copertina a un libro tramite URL HTTPS esterni, senza una funzionalità dedicata al caricamento diretto dei file da parte del personale. L'architettura potrebbe essere estesa integrando **Supabase Storage** per gestire e conservare in modo sicuro sia le copertine dei libri sia le **foto profilo (avatar)** degli utenti, regolamentando caricamenti e accessi mediante policy **Row Level Security (RLS)** e validazione dei formati.

### Progressive Web App, SEO e analytics

Dal punto di vista tecnico, l'applicazione potrebbe essere trasformata in una **Progressive Web App (PWA)** per consentirne l'installazione sui dispositivi mobili, affiancata da un'ottimizzazione **SEO** della struttura e dei metadati delle pagine per migliorare l'indicizzazione nei motori di ricerca.

Un'ulteriore evoluzione potrebbe riguardare l'integrazione di strumenti di **analytics** (come Google Analytics) per raccogliere statistiche aggregate sui titoli più consultati e sulle funzionalità maggiormente utilizzate, accompagnata da una gestione conforme del consenso cookie e della privacy (ad esempio tramite servizi come iubenda).

### Privacy, sicurezza e qualità del software

Un'applicazione destinata a un utilizzo reale richiederebbe ulteriori accorgimenti sul fronte della sicurezza e dell'affidabilità:

- **Strong Password Policy:** nel prototipo attuale il vincolo minimo è mantenuto a 6 caratteri per agevolare le prove di collaudo con le utenze dimostrative; in produzione andrebbero introdotti requisiti più stringenti (8–12 caratteri con combinazione obbligatoria di maiuscole, minuscole, numeri e caratteri speciali), affiancati da un indicatore visivo in tempo reale (*password strength meter*).
- **Validazione degli input e Rate Limiting:** alcuni messaggi di errore derivano direttamente dalle risposte dei servizi sottostanti; un'evoluzione futura prevede la mappatura e localizzazione uniforme di tutti i codici di errore in fase di registrazione e login, insieme a meccanismi di *rate limiting* per prevenire attacchi di tipo *brute-force* o *credential stuffing*.
- **Suite di test automatizzati:** realizzazione di test unitari, di integrazione ed end-to-end (ad esempio con **Vitest** e **Supertest**) per verificare automaticamente i flussi principali e ridurre il rischio di regressioni.

### Funzionalità avanzate, intelligenza artificiale e servizi esterni

Tra gli sviluppi più avanzati potrebbe essere introdotto un sistema di **raccomandazione basato sull'intelligenza artificiale**, capace di suggerire letture affini sulla base delle ricerche, delle categorie preferite, dello storico dei prestiti e delle recensioni lasciate dall'utente.

Infine, in un'ottica di ulteriore espansione verso piattaforme commerciali o multi-sede, l'infrastruttura potrebbe integrare servizi cloud dedicati (come AWS per monitoraggio, elaborazioni asincrone e distribuzione) o **sistemi di pagamento online** (come **Stripe**) per gestire eventuali quote associative o servizi aggiuntivi.

Nel complesso, gli sviluppi descritti permetterebbero di trasformare il prototipo attuale in una piattaforma completa, scalabile e pienamente idonea a un utilizzo continuativo in produzione.
