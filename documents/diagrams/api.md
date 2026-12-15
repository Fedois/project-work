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
| `POST` | `/api/books/new-feedback` | Autenticato (`authenticate` + `requireMember`) | Invio di valutazione (1–5 stelle) e commento |
| `POST` | `/api/reservations` | Autenticato (`authenticate` + `requireMember`) | Creazione o riattivazione richiesta di prenotazione (`PENDING`) |
| `GET` | `/api/reservations/my` | Autenticato (`authenticate` + `requireMember`) | Elenco prenotazioni e prestiti personali |
| `GET` | `/api/reservations/check/:bookId` | Autenticato (`authenticate` + `requireMember`) | Verifica stato prenotazione per un dato libro |
| `PATCH` | `/api/reservations/:id/cancel` | Autenticato (`authenticate` + `requireMember`) | Annullamento di una prenotazione `PENDING`/`APPROVED` |
| `GET` | `/api/admin/stats` | `authenticate` + `requireLibrarian` | Metriche sintetiche dashboard |
| `POST` | `/api/admin/books` | `authenticate` + `requireLibrarian` | Inserimento nuovo libro a catalogo (incluso `isFeatured`) |
| `PATCH` | `/api/admin/books/:id` | `authenticate` + `requireLibrarian` | Aggiornamento metadati e stato `isFeatured` di un libro |
| `DELETE` | `/api/admin/books/:id` | `authenticate` + `requireLibrarian` | Eliminazione libro (bloccata se presenti prestiti attivi o prenotazioni `PENDING`/`APPROVED`) |
| `GET` | `/api/admin/reservations` | `authenticate` + `requireLibrarian` | Elenco di tutte le prenotazioni con filtro opzionale per stato |
| `PATCH` | `/api/admin/reservations/:id/status` | `authenticate` + `requireLibrarian` | Modifica stato prenotazione (`PENDING`, `APPROVED`, `REJECTED`, `CANCELLED`, `FULFILLED`) |
| `POST` | `/api/admin/reservations/:id/fulfill` | `authenticate` + `requireLibrarian` | Evasione atomica prenotazione (`FULFILLED`) con creazione prestito e decremento copie |
| `GET` | `/api/admin/loans` | `authenticate` + `requireLibrarian` | Elenco generale dei prestiti (`?activeOnly=true` opzionale) |
| `PATCH` | `/api/admin/loans/:id/return` | `authenticate` + `requireLibrarian` | Registrazione restituzione, reintegro scorta e pulizia prenotazione |