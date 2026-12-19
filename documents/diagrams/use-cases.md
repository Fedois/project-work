## Diagramma dei Casi d'Uso (Use Case Diagram)

Il seguente diagramma descrive gli attori del sistema (**Visitatore non autenticato**, **Iscritto / `MEMBER`**, **Bibliotecario / `LIBRARIAN`** e **Amministratore / `ADMIN`**) e le relative interazioni con la piattaforma Bibliois:
- il ruolo `MEMBER` accede alle funzioni pubbliche, di recensione e all'area personale *Le mie prenotazioni*;
- il ruolo `LIBRARIAN` è limitato esclusivamente alla *Dashboard Bibliotecario*;
- il ruolo `ADMIN` possiede visibilità completa su entrambe le aree.

```mermaid
flowchart LR
    Guest["Visitatore (Non autenticato)"]
    Member["Iscritto (MEMBER / ADMIN)"]
    Librarian["Bibliotecario (LIBRARIAN / ADMIN)"]

    subgraph AuthSys["Autenticazione & Profilo"]
        UC_Reg["Registrazione account"]
        UC_Login["Accesso / Login"]
        UC_Logout["Disconnessione"]
    end

    subgraph CatalogSys["Catalogo & Scheda libro"]
        UC_Browse["Consultazione vetrina In evidenza & catalogo con filtri"]
        UC_ViewDetail["Visualizzazione scheda libro & copie"]
        UC_Feedback["Pubblicazione recensione (1-5 stelle)"]
    end

    subgraph MemberSys["Le mie prenotazioni (MEMBER / ADMIN)"]
        UC_Reserve["Richiesta prenotazione (PENDING)"]
        UC_ViewMyBooks["Monitoraggio prenotazioni & scadenze"]
        UC_CancelRes["Annullamento prenotazione (PENDING)"]
    end

    subgraph AdminSys["Dashboard Bibliotecario (LIBRARIAN / ADMIN)"]
        UC_Stats["Statistiche riepilogative"]
        UC_ManageCatalog["CRUD Catalogo & gestione flag In evidenza"]
        UC_ApproveReject["Approvazione / Rifiuto prenotazioni"]
        UC_FulfillLoan["Registrazione prestito da prenotazione (FULFILLED)"]
        UC_ReturnLoan["Registrazione restituzione & reintegro copia"]
    end

    Guest --> UC_Browse & UC_ViewDetail & UC_Reg & UC_Login

    Member --> UC_Browse & UC_ViewDetail & UC_Logout & UC_Feedback & UC_Reserve & UC_ViewMyBooks & UC_CancelRes

    Librarian --> UC_Login & UC_Logout & UC_Stats & UC_ManageCatalog & UC_ApproveReject & UC_FulfillLoan & UC_ReturnLoan
```
