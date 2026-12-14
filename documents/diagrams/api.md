# Specifiche delle API RESTful

La tabella seguente riassume l'interfaccia di comunicazione esposta dal backend:

| Metodo | Endpoint | Ruolo Richiesto | Descrizione |
|---|---|---|---|
| `GET` | `/api/health` (anche `/health`) | Pubblico | Health-check di processo per monitoring infrastrutturale |
| `POST` | `/api/auth/register` | Pubblico | Registrazione di un nuovo lettore (`MEMBER`) |
| `POST` | `/api/auth/login` | Pubblico | Autenticazione e rilascio cookie HttpOnly (`sb_access_token`, `sb_refresh_token`) |
| `POST` | `/api/auth/logout` | Pubblico | Revoca della sessione (se presente token) e cancellazione cookie |
| `GET` | `/api/auth/me` | Autenticato | Ritorna il profilo dell'utente loggato (con refresh trasparente via `authenticate`) |
| `GET` | `/api/books` | Pubblico | Ricerca e consultazione catalogo con filtri (`search`, `category`, `sortBy`, `featured`) |
| `GET` | `/api/books/:id` | Pubblico | Scheda dettagliata del singolo volume e recensioni |
| `POST` | `/api/books/new-feedback` | Autenticato (`authenticate` + `requireUserLogged`) | Invio di valutazione (1–5 stelle) e commento |
| `POST` | `/api/reservations` | Autenticato (`authenticate` + `requireUserLogged`) | Creazione o riattivazione richiesta di prenotazione (`PENDING`) |
| `GET` | `/api/reservations/my` | Autenticato (`authenticate` + `requireUserLogged`) | Elenco prenotazioni e prestiti personali |
| `GET` | `/api/reservations/check/:bookId` | Autenticato (`authenticate` + `requireUserLogged`) | Verifica stato prenotazione per un dato libro |
| `PATCH` | `/api/reservations/:id/cancel` | Autenticato (`authenticate` + `requireUserLogged`) | Annullamento di una prenotazione `PENDING`/`APPROVED` |
| `GET` | `/api/admin/stats` | `LIBRARIAN` / `ADMIN` | Metriche sintetiche dashboard (KPI) |
| `POST` | `/api/admin/books` | `LIBRARIAN` / `ADMIN` | Inserimento nuovo libro a catalogo (incluso `isFeatured`) |
| `PATCH` | `/api/admin/books/:id` | `LIBRARIAN` / `ADMIN` | Aggiornamento metadati e stato `isFeatured` di un libro |
| `DELETE` | `/api/admin/books/:id` | `LIBRARIAN` / `ADMIN` | Eliminazione libro (bloccata se presenti prestiti attivi o prenotazioni `PENDING`/`APPROVED`) |
| `GET` | `/api/admin/reservations` | `LIBRARIAN` / `ADMIN` | Elenco di tutte le prenotazioni con filtro opzionale per stato |
| `PATCH` | `/api/admin/reservations/:id/status` | `LIBRARIAN` / `ADMIN` | Modifica stato prenotazione (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`, `FULFILLED`) |
| `POST` | `/api/admin/reservations/:id/fulfill` | `LIBRARIAN` / `ADMIN` | Evasione atomica prenotazione (`FULFILLED`) con creazione prestito e decremento copie |
| `GET` | `/api/admin/loans` | `LIBRARIAN` / `ADMIN` | Elenco generale dei prestiti (`?activeOnly=true` opzionale) |
| `PATCH` | `/api/admin/loans/:id/return` | `LIBRARIAN` / `ADMIN` | Registrazione restituzione, reintegro scorta e pulizia prenotazione |