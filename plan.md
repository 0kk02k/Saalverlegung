# Webapp "Saalverlegung Berlin"

Plattform zur Mitteilung von Saalverlegungen an Berliner Gerichten

---

## Ziel

Eine Webapp, in der Rechtsanwaelte, Gerichtsbeschaeftigte und andere Beteiligte Saalverlegungen bei Verhandlungen an Berliner Gerichten eintragen und einsehen koennen. Nutzer authentifizieren sich persoenlich und erhalten eine Reputationsbewertung durch andere Nutzer.

---

## Tech-Stack

### Phase 1-3: Lokale Entwicklung mit PocketBase

| Komponente | Technologie |
|---|---|
| Frontend | React 19 + Vite + TypeScript |
| Styling | Tailwind CSS 4 |
| Backend/Auth/DB | PocketBase (lokal, einzelne Datei) |
| Realtime | PocketBase Realtime (SSE) |
| Hosting | Lokal (`localhost`) |

### Spaetere Migration: Appwrite Cloud

| Komponente | Technologie |
|---|---|
| Backend/Auth/DB | Appwrite Cloud |
| Realtime | Appwrite Realtime (WebSocket) |
| Hosting Frontend | Netlify |
| Hosting Backend | Appwrite Cloud (appwrite.io) |

### Vorteile von PocketBase fuer die Entwicklungsphase

- **Einzelne ausfuehrbare Datei** -- kein Docker, kein Server-Setup
- **Eingebaute Admin-UI** unter `http://localhost:8090/_/`
- **SQLite** -- keine externe Datenbank noetig
- **Auth, Realtime, API** -- alles out-of-the-box
- **JavaScript SDK** -- aehnliche API wie Appwrite
- **Schnelles Prototyping** -- Collections direkt in der Admin-UI erstellen

---

## Berliner Gerichtsstandorte (Seed-Daten)

### Ordentliche Gerichtsbarkeit

| Gericht | Adresse |
|---|---|
| **Kammergericht (OLG)** | Elssholzstr. 30-33, 10781 Berlin |
| **Landgericht Berlin I** (Strafsachen) | Turmstr. 91, 10559 Berlin / Tegeler Weg 17-21, 10589 Berlin |
| **Landgericht Berlin II** (Zivilsachen) | Littenstr. 12-17, 10179 Berlin |
| AG Charlottenburg | Amtsgerichtsplatz 1, 14057 Berlin |
| AG Koepenick | Mandrellaplatz 6, 12555 Berlin |
| AG Kreuzberg | Moeckernstr. 130, 10963 Berlin |
| AG Lichtenberg | Roedeliusplatz 1, 10365 Berlin |
| AG Mitte | Littenstr. 12-17, 10179 Berlin |
| AG Neukoelln | Karl-Marx-Str. 77/79, 12043 Berlin |
| AG Pankow/Weissensee | Parkstr. 71, 13086 Berlin |
| AG Schoeneberg | Grunewaldstr. 66-67, 10823 Berlin |
| AG Spandau | Altstaedter Ring 7, 13597 Berlin |
| AG Tiergarten | Turmstr. 91, 10559 Berlin |
| AG Wedding | Brunnenplatz 1, 13357 Berlin |

### Fachgerichte

| Gericht | Adresse |
|---|---|
| Arbeitsgericht Berlin | Magdeburger Platz 1, 10785 Berlin |
| Landesarbeitsgericht Berlin-Brandenburg | Magdeburger Platz 1, 10785 Berlin |
| Sozialgericht Berlin | Invalidenstr. 52, 10557 Berlin |
| Verwaltungsgericht Berlin | Kirchstr. 7, 10557 Berlin |
| Oberverwaltungsgericht Berlin-Brandenburg | Hardenbergstr. 31, 10623 Berlin |
| Finanzgericht Berlin-Brandenburg | Von-Schoen-Str. 10, 03050 Cottbus *(Sitzungen auch in Berlin)* |

---

## Datenmodell (PocketBase Collections)

```mermaid
erDiagram
    users ||--o{ saalverlegung : erstellt
    users ||--o{ bewertungen : bewertet
    users ||--o{ bewertungen : wird_bewertet

    users {
        string id PK
        string email
        string name
        string rolle "anwalt | richter | gerichtsbeschaeftigter | sonstige"
        string kanzlei
        float reputation_score
        int bewertungen_count
    }

    saalverlegung {
        string id PK
        relation autor FK
        string gericht_id "Pflicht"
        string gericht_name "Pflicht"
        string original_saal "Pflicht"
        string neuer_saal "Pflicht"
        string aktenzeichen "optional"
        string verhandlungsdatum "optional"
        string verhandlungszeit "optional"
        string grund "optional"
        string status "aktiv | aufgehoben | abgelaufen"
    }

    bewertungen {
        string id PK
        relation bewerter FK
        relation bewerteter FK
        int wert "1-5"
        string kommentar
    }
```

**Hinweis:** PocketBase erstellt automatisch `id`, `created`, `updated` Felder. Die `users`-Collection ist die eingebaute Auth-Collection mit erweiterten Feldern.

---

### Pflichtfeld-Strategie

Geringe Einstiegshuerde: Nur 3 Felder sind Pflicht, alle weiteren Angaben optional.

| Feld | Pflicht | Begruendung |
|---|---|---|
| Gericht (gericht_id + gericht_name) | Ja | Zuordnung zum Standort |
| Bisheriger Saal (original_saal) | Ja | Identifikation der Verlegung |
| Neuer Saal (neuer_saal) | Ja | Kerninformation der Verlegung |
| Aktenzeichen | Nein | Nicht jeder kennt es / will es teilen |
| Verhandlungsdatum | Nein | Kann nachgetragen werden |
| Verhandlungszeit | Nein | Kann nachgetragen werden |
| Grund | Nein | Zusatzinfo, war bereits optional |

---

## App-Architektur

```mermaid
flowchart TB
    subgraph Local["Lokale Entwicklung"]
        SPA["React SPA<br/>Vite + TypeScript + Tailwind<br/>localhost:5173"]
        PB["PocketBase<br/>Auth + DB + Realtime + Admin-UI<br/>localhost:8090"]
    end

    SPA -->|"PocketBase JS SDK"| PB
    PB -->|"SSE Realtime"| SPA

    subgraph Prod["Spaetere Produktion"]
        Netlify["Netlify<br/>Frontend Hosting"]
        AW["Appwrite Cloud<br/>Auth + DB + Realtime"]
    end

    Local -.->|"Migration"| Prod
```

---

## Migrationsstrategie PocketBase -> Appwrite

Die Migration erfolgt erst wenn die App funktional komplett ist. Benoetigt:

1. **Abstraktionsschicht** -- Backend-Aufrufe ueber eine Service-Klasse (`src/lib/backend.ts`) statt direkter SDK-Aufrufe, damit der Wechsel nur an einer Stelle stattfindet
2. **Daten-Export** -- PocketBase-Daten via Admin-API exportieren
3. **Collection-Mapping** -- PocketBase Collections -> Appwrite Collections (Attribut-Typen anpassen)
4. **Auth-Migration** -- Nutzer muessen sich bei Appwrite neu registrieren (Passwoerter nicht uebertragbar)
5. **Realtime-Umstellung** -- SSE (PocketBase) -> WebSocket (Appwrite)
6. **Deployment** -- Frontend auf Netlify, Backend auf Appwrite Cloud

---

## Projektstruktur

```
saalverlegung2/
├── pocketbase/               PocketBase Binary + Daten
│   ├── pocketbase.exe
│   └── pb_data/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/               Button, Input, Card, Badge, Toast
│   │   ├── Navbar.tsx
│   │   ├── ProtectedRoute.tsx
│   │   ├── SaalverlegungCard.tsx
│   │   ├── SaalverlegungForm.tsx
│   │   ├── FilterBar.tsx
│   │   ├── CalendarOverview.tsx
│   │   ├── DayMarker.tsx
│   │   ├── ReputationBadge.tsx
│   │   └── BewertungForm.tsx
│   ├── context/
│   │   └── AuthContext.tsx
│   ├── data/
│   │   └── gerichte-seed.ts
│   ├── hooks/
│   │   ├── useSaalverlegungen.ts
│   │   ├── useFilteredSaalverlegungen.ts
│   │   ├── useCalendarVerlegungen.ts
│   │   ├── useRealtimeSaalverlegungen.ts
│   │   ├── useBewertungen.ts
│   │   └── useReputation.ts
│   ├── lib/
│   │   └── pocketbase.ts     PocketBase Client
│   ├── pages/
│   │   ├── DashboardPage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── SaalverlegungErstellenPage.tsx
│   │   ├── SaalverlegungDetailPage.tsx
│   │   └── ProfilPage.tsx
│   ├── App.tsx
│   └── main.tsx
├── .env
├── .gitignore
├── netlify.toml
├── tsconfig.json
├── vite.config.ts
└── package.json
```
