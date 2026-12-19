# Specifiche delle API RESTful

La tabella seguente riassume l'interfaccia di comunicazione esposta dal backend Express (`backend/src/routes`):

| Metodo | Endpoint | Middleware / Ruolo Richiesto | Descrizione |
|---|---|---|---|
| `GET` | `/api/health` (anche `/health`) | Pubblico | Health-check di processo per monitoring infrastrutturale |
| `POST` | `/api/auth/register` | Pubblico | Registrazione di un nuovo lettore (`MEMBER`) |
| `POST` | `/api/auth/login` | Pubblico | Autenticazione e rilascio cookie HttpOnly (`sb_access_token`, `sb_refresh_token`) |
| `POST` | `/api/auth/logout` | Pubblico | Revoca della sessione su Supabase (se presente token) e cancellazione cookie |
| `GET` | `/api/auth/me` | `authenticate` | Ritorna il profilo dell'utente loggato (con refresh trasparente via cookie) |
| `GET` | `/api/books` | Pubblico | Ricerca e consultazione catalogo con filtri (`search`, `category`, `sortBy`, `featured`) |
| `GET` | `/api/books/:id` | Pubblico | Scheda dettagliata del singolo volume e recensioni |
| `POST` | `/api/books/:id/feedback` | `authenticate` + `requireMember` (`MEMBER` / `ADMIN`) | Invio valutazione (1–5 stelle), titolo e commento (max 1 per utente/libro) |
| `POST` | `/api/reservations` | `authenticate` + `requireMember` (`MEMBER` / `ADMIN`) | Creazione o riattivazione richiesta di prenotazione (`PENDING`) |
| `GET` | `/api/reservations/my` | `authenticate` + `requireMember` (`MEMBER` / `ADMIN`) | Elenco prenotazioni e prestiti personali dell'utente |
| `GET` | `/api/reservations/check/:bookId` | `authenticate` + `requireMember` (`MEMBER` / `ADMIN`) | Verifica stato prenotazione per un dato libro |
| `PATCH` | `/api/reservations/:id/cancel` | `authenticate` + `requireMember` (`MEMBER` / `ADMIN`) | Annullamento di una prenotazione in stato `PENDING` o `APPROVED` |
| `GET` | `/api/admin/stats` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Metriche sintetiche dashboard (libri, iscritti, prestiti attivi/scaduti, `PENDING`) |
| `POST` | `/api/admin/books` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Inserimento nuovo libro a catalogo (incluso `isFeatured`) |
| `PATCH` | `/api/admin/books/:id` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Aggiornamento metadati, giacenza e flag `isFeatured` |
| `DELETE` | `/api/admin/books/:id` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Eliminazione libro (bloccata se presenti prestiti attivi o prenotazioni `PENDING`/`APPROVED`) |
| `GET` | `/api/admin/reservations` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Elenco di tutte le prenotazioni con filtro opzionale per stato |
| `PATCH` | `/api/admin/reservations/:id/status` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Modifica stato prenotazione (`PENDING`, `APPROVED`, `FULFILLED`, `REJECTED`, `CANCELLED`) |
| `POST` | `/api/admin/reservations/:id/fulfill` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Evasione atomica prenotazione `APPROVED` → `FULFILLED` (`quantity > 0`) con creazione `Loan` e decremento copie (-1) |
| `GET` | `/api/admin/loans` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Elenco generale dei prestiti (`?active=true` opzionale) |
| `PATCH` | `/api/admin/loans/:id/return` | `authenticate` + `requireLibrarian` (`LIBRARIAN` / `ADMIN`) | Registrazione restituzione (`returnedAt`), incremento scorta (+1) e pulizia prenotazione |
