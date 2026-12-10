# Hubiblio
Piattaforma digitale per la gestione dei servizi di una biblioteca, disponibile su [https://hubiblio.netlify.app](https://hubiblio.netlify.app)

## Documentazione
Tutta la documentazione del progetto, inclusi gli screenshots, è disponibile nella cartella [documenti](./documents/).

## Tecnologie
- Frontend: React (19.3.1), TypeScript (6.0.3), Vite (8.3.4)
- Backend: Node.js (24.17.0), Express (5.3.0), TypeScript (7.0.2)
- Database: PostgreSQL su Supabase e Prisma ORM (7.3.0)
- Autenticazione: Supabase Auth
- Deploy frontend: Netlify
- Deploy backend: Render
- Package manager: npm (11.13.0)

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
dopo aver configurato le variabili d'ambiente, eseguire i seguenti comandi nel terminale del backend:

```bash
npx prisma generate
npx prisma migrate deploy
npx prisma db seed 
```

Il primo comando genera Prisma Client, mentre il secondo applica al DB le migrazioni presenti, creando le tabelle e gli indici. Il terzo comando inserisce i dati iniziali previsti dall'applicazione. Dopodichè, sempre nella cartella backend, avviare il server:

```bash
npm run dev
```
