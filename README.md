# Hubiblio
Piattaforma digitale per la gestione dei servizi di una biblioteca, disponibile su [https://hubiblio.netlify.app](https://hubiblio.netlify.app)

## Documentazione
Tutta la documentazione del progetto, inclusi gli screenshots, è disponibile nella cartella [documenti](./documents/).

## Tecnologie
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express, TypeScript
- Database: Prisma ORM e Supabase (PostgreSQL)
- Autenticazione: Supabase Auth
- Deploy: Netlify (frontend) e Render (backend)

## Avvio del progetto
### Frontend

Aprire terminale e accedere alla cartella [frontend](./frontend/)
```bash
cd frontend
npm install
npm run dev
```

### Backend
Aprire un secondo terminale e accedere alla cartella [backend](./backend/)

```bash
cd backend
npm install
```

Creare un file .env nella cartella [backend](./backend/) con le variabili d'ambiente necessari alla connessione con Supabase e alla configurazione server.

```bash 
DATABASE_URL="EXAMPLE"
DIRECT_URL="EXAMPLE"
SUPABASE_URL="EXAMPLE"
SUPABASE_SECRET_KEY="EXAMPLE"
```
Per ottenere i valori necessari, bisogna andare su [supabase.com](https://supabase.com), accedere e creare un nuovo progetto. Dopodichè, cliccare il pulsante "🔌Connect" nella barra di navigazione del progetto, per recuperare le informazioni di connessione. Infine,
Dopo aver configurato le variabili d'ambiente, eseguire i seguenti comandi nel terminale del backend:

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed 
```

Il primo comando genera Prisma Client, mentre il secondo applica al DB le migrazioni presenti, creando le tabelle e gli indici. Il terzo comando inserisce i dati iniziali previsti dall'applicazione. Dopodichè, sempre nella cartella backend, avviare il server:

```bash
npm run dev
```

## Specifiche Tecniche
- node 24.17.0
- npm 11.13.0
- vite 8.3.4
- react 19.3.1
- express 5.3.0
- typescript 7.0.2
