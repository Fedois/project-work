## Diagramma di Sequenza: Autenticazione e Controllo degli Accessi (RBAC)

Questo diagramma illustra come il sistema applicativo gestisce la sessione e la segregazione dei ruoli (`MEMBER`, `LIBRARIAN`, `ADMIN`), includendo:
- l'autenticazione tramite cookie `HttpOnly` (`sb_access_token` e `sb_refresh_token` con validità 30 giorni) instradata tramite il proxy `/api/*` di Netlify;
- il rinnovo trasparente della sessione allo scadere del JWT (`auth.service.ts` con deduplicazione e cache 15s);
- il blocco bidirezionale dei ruoli: `MEMBER` non può accedere a `/dashboard` né alle API `/api/admin/*`, mentre `LIBRARIAN` può accedere esclusivamente a `/dashboard` e alle API amministrative (`ADMIN` ha accesso completo a tutto).

```mermaid
sequenceDiagram
    autonumber
    actor Utente as Utente (MEMBER, LIBRARIAN o ADMIN)
    participant Browser as Browser Client (Netlify /api/*)
    participant Router as React Router (ProtectedRoute)
    participant Backend as Express API Server (Render)
    participant Middleware as auth.middleware (authenticate / requireLibrarian / requireMember)
    participant AuthSvc as auth.service (inFlight & cache 15s)
    participant Supa as Supabase Auth (Auth Server)
    participant DB as Database (PostgreSQL / Prisma)

    %% Scenario 1: Login & Emissione Token HttpOnly
    Note over Utente, DB: SCENARIO 1: Autenticazione & Rilascio Cookie Sessione (30 giorni)
    Utente->>Browser: Inserisce credenziali (email, password)
    Browser->>Backend: POST /api/auth/login { email, password }
    Backend->>Supa: signInWithPassword({ email, password })
    Supa-->>Backend: Token JWT (access_token 1h, refresh_token)
    Backend->>DB: prisma.user.findUnique({ where: { email } })
    DB-->>Backend: Dati Utente & Ruolo (MEMBER / LIBRARIAN / ADMIN)
    Backend-->>Browser: 200 OK + Set-Cookie: sb_access_token & sb_refresh_token (HttpOnly, Secure, SameSite: none in prod, 30gg)
    Browser-->>Utente: Stato salvato in AuthContext (LIBRARIAN rediretto a "/dashboard")

    %% Scenario 2: Verifica Sessione & Refresh Trasparente
    Note over Utente, DB: SCENARIO 2: Verifica /api/auth/me con Access Token scaduto
    Browser->>Backend: GET /api/auth/me (Cookie HttpOnly, cache: no-store)
    Backend->>Middleware: authenticate(req, res, next)
    Middleware->>Supa: getUser(sb_access_token)
    Supa-->>Middleware: Token JWT scaduto (> 1h) o assente
    Middleware->>AuthSvc: refreshUserSession(sb_refresh_token)
    AuthSvc->>Supa: refreshSession (deduplicato su chiamate parallele + cache 15s)
    Supa-->>AuthSvc: Nuova coppia (access_token, refresh_token)
    AuthSvc->>DB: prisma.user.findUnique({ where: { email } })
    DB-->>AuthSvc: Dati Utente & Ruolo
    AuthSvc-->>Middleware: { user, session }
    Middleware-->>Browser: Set-Cookie aggiornati (30gg) + Cache-Control: no-store
    Backend-->>Browser: 200 OK { status: "ok", user }

    %% Scenario 3: Tentativi non autorizzati (Segregazione Bidirezionale Ruoli)
    Note over Utente, DB: SCENARIO 3: Violazione Privilegi (MEMBER su Dashboard o LIBRARIAN su rotte Lettore)
    alt MEMBER forza "/dashboard" oppure LIBRARIAN forza "/", "/books/:id", "/my-books"
        Utente->>Browser: Navigazione su rotta non consentita al ruolo
        Browser->>Router: Valuta ProtectedRoute (allowedRoles / blockedRoles)
        Router-->>Browser: Redirect automatico (MEMBER -> "/" | LIBRARIAN -> "/dashboard")
    else Chiamata Diretta API /api/admin/* da parte di MEMBER
        Utente->>Backend: POST /api/admin/books (Cookie HttpOnly)
        Backend->>Middleware: authenticate + requireLibrarian
        Middleware-->>Utente: HTTP 403 Forbidden {"status": "error", "message": "Accesso negato: richiesto ruolo ADMIN o LIBRARIAN"}
    else Chiamata Diretta API /api/reservations/* o feedback da parte di LIBRARIAN
        Utente->>Backend: POST /api/reservations (Cookie HttpOnly)
        Backend->>Middleware: authenticate + requireMember
        Middleware-->>Utente: HTTP 403 Forbidden {"status": "error", "message": "Accesso negato: richiesto ruolo ADMIN o MEMBER"}
    end

    %% Scenario 4: Accesso Autorizzato Dashboard
    Note over Utente, DB: SCENARIO 4: Accesso Autorizzato alla Dashboard (LIBRARIAN / ADMIN)
    Utente->>Browser: Accede a "/dashboard"
    Browser->>Router: Valuta ProtectedRoute (allowedRoles: ['LIBRARIAN', 'ADMIN'])
    Router-->>Browser: Autorizzato -> Rendering layout Dashboard
    Browser->>Backend: GET /api/admin/stats (Cookie HttpOnly)
    Backend->>Middleware: authenticate & requireLibrarian
    Middleware-->>Backend: Accesso garantito (200 OK)
    Backend->>DB: Conteggio libri, iscritti, prestiti e prenotazioni in attesa
    DB-->>Backend: Dati aggregati
    Backend-->>Browser: JSON con metriche statistiche (Cache-Control: no-store)
    Browser-->>Utente: Visualizzazione delle Stat Card aggiornate in tempo reale
```
