## Diagramma dei Casi d'Uso (Use Case Diagram)

Il seguente diagramma descrive gli attori del sistema (**Visitatore non autenticato**, **Iscritto / Member** e **Bibliotecario / Admin**) e le relative interazioni con la piattaforma Hubiblio.

```mermaid
flowchart LR
    Guest["Visitatore (Non autenticato)"]
    Member["Iscritto (Ruolo MEMBER)"]
    Librarian["Bibliotecario (LIBRARIAN / ADMIN)"]

    subgraph AuthSys["Autenticazione & Profilo"]
        UC_Reg["Registrazione account"]
        UC_Login["Accesso / Login"]
        UC_Logout["Disconnessione"]
    end

    subgraph CatalogSys["Catalogo & Scheda libro"]
        UC_Browse["Consultazione vetrina In evidenza & catalogo con filtri"]
        UC_ViewDetail["Visualizzazione scheda libro & copie"]
        UC_Feedback["Pubblicazione recensione & Prenotazione prestito"]
    end

    subgraph MemberSys["Le mie prenotazioni (Ruolo MEMBER)"]
        UC_Reserve["Richiesta prenotazione (PENDING)"]
        UC_ViewMyBooks["Monitoraggio prenotazioni & scadenze"]
        UC_CancelRes["Annullamento prenotazione personale"]
    end

    subgraph AdminSys["Dashboard Bibliotecario (Ruolo LIBRARIAN / ADMIN)"]
        UC_Stats["Statistiche riepilogative"]
        UC_ManageCatalog["CRUD Catalogo (Aggiunta, Modifica, Rimozione protetta)"]
        UC_ApproveReject["Approvazione / Rifiuto prenotazioni"]
        UC_FulfillLoan["Registrazione prestito da prenotazione (FULFILLED)"]
        UC_ReturnLoan["Registrazione restituzione & reintegro copia"]
    end

    Guest --> UC_Browse & UC_ViewDetail & UC_Reg & UC_Login

    Member --> UC_Browse & UC_ViewDetail & UC_Logout & UC_Feedback & UC_Reserve & UC_ViewMyBooks & UC_CancelRes

    Librarian --> UC_Login & UC_Logout & UC_Stats & UC_ManageCatalog & UC_ApproveReject & UC_FulfillLoan & UC_ReturnLoan
```
