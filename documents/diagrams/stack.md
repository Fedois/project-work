## Stack tecnologico

Il diagramma mostra l'architettura tecnologica della webapp e come i diversi livelli del sistema interagiscono tra loro: il frontend SPA (ospitato su Netlify con proxy reverse `/api/*` verso Render per mantenere il contesto *first-party* delle chiamate) comunica tramite richieste HTTPS/JSON con il backend Express, che gestisce la logica di business, l'autenticazione via cookie `HttpOnly` e l'accesso ai dati tramite Prisma ORM. I dati vengono persistiti nel database PostgreSQL gestito su Supabase.

```mermaid
flowchart TB
    A["Frontend — React 19 + Vite + TypeScript (Netlify + Proxy /api/*)"] -- Richieste HTTPS Same-Origin --> B("Backend — Node.js + Express + TypeScript (Render)")
    B -- Risposte JSON & Cookie HttpOnly --> A
    B -- Query & Transazioni ACID tramite Prisma --> C[("Database — Supabase (PostgreSQL)")]
    C -- Risultati delle query --> B
    n1["Catalogo, Vetrina In evidenza, Scheda libro, Le mie prenotazioni, Dashboard"]
    n2["Route, Middleware Auth/RBAC (requireLibrarian / requireMember), Cookie & Refresh"]
    n3["Utenti, Libri (isFeatured), Prestiti, Prenotazioni, Feedback"]

    n1@{ shape: text}
    n2@{ shape: text}
    n3@{ shape: text}
    n1 --- A
    n2 --- B
    n3 --- C
```

### Architettura a tre livelli

```mermaid
---
config:
  flowchart:
    nodeSpacing: 15
    rankSpacing: 18
    padding: 6
---
flowchart LR
    subgraph ClientTier["Livello di Presentazione<br>(Frontend SPA - Netlify)"]
        UI["Interfaccia Utente<br>(React 19+<br>TypeScript + Vite)"]
        State["State Management<br>(Context API:<br>AuthContext,<br>ToastContext)"]
        Routing["Client Routing<br>(React Router v7 +<br>ProtectedRoute RBAC)"]
        APIClient["API Client<br>(apiFetch no-store)<br>+ Proxy _redirects /api/*"]
    end

    subgraph AppTier["Livello Applicativo<br>(Backend REST API - Render)"]
        Server["Express Web Server v5<br>(Node.js v24 +<br>TypeScript)"]
        ProxyConf["Reverse Proxy & Cache<br>(trust proxy + no-store<br>+ Vary: Cookie)"]
        AuthMid["Security Middleware<br>(authenticate, cookies.ts,<br>requireLibrarian, requireMember)"]
        Controllers["Controller Layer<br>(auth, book,<br>reservation, admin)"]
        Services["Service Layer<br>(business logic,<br>prisma.$transaction,<br>refresh cache 15s)"]
        ORM["Prisma ORM Client<br>(Type-Safe<br>Database Access)"]
    end

    subgraph DataTier["Livello di Persistenza<br>(Database &amp; Identity)"]
        PG[("PostgreSQL<br>Database<br>(Supabase Cloud)")]
        AuthService[("Supabase Auth<br>(JWT &amp;<br>Bcrypt Engine)")]
    end

    UI --- State & Routing
    Routing --- APIClient
    Server --- ProxyConf & AuthMid
    AuthMid --- Controllers
    Controllers --- Services
    Services --- ORM
    ORM --- PG
    Services -.-> AuthService
    APIClient -- "HTTPS /api/* Same-Origin<br>JSON + Cookie HttpOnly" --> Server
    Server -- "HTTP 200/201/400/401/403/404<br>+ Set-Cookie (30gg)" --> APIClient
```
