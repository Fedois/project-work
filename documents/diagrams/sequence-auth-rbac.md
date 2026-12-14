## Diagramma di Sequenza: Autenticazione e Controllo degli Accessi (RBAC)

Questo diagramma illustra come il sistema applicativo gestisce l'accesso alle risorse protette, includendo il flusso di autenticazione tramite cookie *first-party* (`SameSite=none` su proxy Netlify `/api/*`), il rinnovo trasparente della sessione con `sb_refresh_token` allo scadere del JWT (`auth.service.ts`) e il blocco delle rotte o API riservate.

```mermaid
sequenceDiagram
    autonumber
    actor Utente as Utente (MEMBER o LIBRARIAN)
    participant Browser as Browser Client (Netlify /api/*)
    participant Router as React Router (ProtectedRoute)
    participant Backend as Express API Server (Render)
    participant Middleware as auth.middleware (authenticate / requireLibrarian)
    participant AuthSvc as auth.service (inFlight & cache 15s)
    participant Supa as Supabase Auth (Auth Server)
    participant DB as Database (PostgreSQL / Prisma)

    %% Scenario 1: Login & Emissione Token HttpOnly
    Note over Utente, DB: SCENARIO 1: Autenticazione & Rilascio Cookie First-Party (30 giorni)
    Utente->>Browser: Inserisce credenziali (email, password)
    Browser->>Backend: POST /api/auth/login { email, password }
    Backend->>Supa: signInWithPassword({ email, password })
    Supa-->>Backend: Token JWT (access_token 1h, refresh_token)
    Backend->>DB: prisma.user.findUnique({ where: { email } })
    DB-->>Backend: Dati Utente & Ruolo (MEMBER / LIBRARIAN / ADMIN)
    Backend-->>Browser: 200 OK + Set-Cookie: sb_access_token & sb_refresh_token (HttpOnly, Secure, SameSite: none, 30gg)
    Browser-->>Utente: Login completato, stato memorizzato in AuthContext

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

    %% Scenario 3: Tentativo di Accesso a Risorsa Amministrativa da parte di MEMBER
    Note over Utente, DB: SCENARIO 3: Tentativo non autorizzato da parte di un MEMBER
    alt Accesso da Interfaccia Utente (URL /dashboard)
        Utente->>Browser: Digita manualmente "/dashboard"
        Browser->>Router: Valuta ProtectedRoute (allowedRoles: ['LIBRARIAN', 'ADMIN'])
        Router->>Router: Verifica user.role == 'MEMBER'
        Router-->>Browser: Accesso negato a livello Client -> Redirect immediato a "/"
    else Chiamata Diretta API (es. POST /api/admin/books)
        Utente->>Backend: POST /api/admin/books { ... } (Cookie HttpOnly)
        Backend->>Middleware: authenticate(req, res, next)
        Middleware->>Supa: Verifica validità firma token JWT
        Supa-->>Middleware: Token valido
        Middleware->>DB: prisma.user.findUnique({ where: { email } })
        DB-->>Middleware: user: { id: "...", role: "MEMBER" }
        Middleware->>Backend: res.locals.user = user
        Backend->>Middleware: requireLibrarian(req, res, next)
        Middleware->>Middleware: Controllo: user.role !== 'LIBRARIAN' && user.role !== 'ADMIN'
        Middleware-->>Utente: HTTP 403 Forbidden { status: "error", message: "Accesso negato: richiesto ruolo LIBRARIAN o ADMIN" }
    end

    %% Scenario 4: Accesso Autorizzato da parte di LIBRARIAN
    Note over Utente, DB: SCENARIO 4: Accesso Autorizzato da parte di un LIBRARIAN
    Utente->>Browser: Clicca su "Dashboard" (visibile solo a LIBRARIAN/ADMIN)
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
