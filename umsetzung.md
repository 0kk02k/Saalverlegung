# Umsetzungsplan: Saalverlegung Berlin

Stufenweise Entwicklung vom kleinsten funktionsfaehigen Prototyp bis zur vollstaendigen App.
Backend: PocketBase (lokal). Migration auf Appwrite Cloud erfolgt in einer separaten Phase.

---

## Phase 0 -- MVP (Minimal Viable Product) ✅

**Ziel:** Die einfachste Version, die einen echten Nutzen stiftet: Ein Nutzer kann sich einloggen, eine Saalverlegung eintragen und alle Eintraege sehen.

### 0.1 Projekt-Grundgeruest ✅

- **Dateien erstellen/anpassen:**
  - `package.json`, `vite.config.ts`, `tsconfig.json` (bereits vorhanden)
  - `src/main.tsx`, `src/App.tsx`
  - `src/lib/pocketbase.ts` (PocketBase Client-Konfiguration)
  - `.env` (PocketBase URL)
- **Aktionen:**
  - PocketBase-Binary herunterladen und unter `pocketbase/` ablegen
  - PocketBase starten: `./pocketbase/pocketbase serve`
  - Admin-Account in PocketBase erstellen (http://localhost:8090/_/)
  - `pocketbase` JS SDK installieren (`npm install pocketbase`)
  - Appwrite SDK entfernen (`npm uninstall appwrite`)
  - `src/lib/appwrite.ts` durch `src/lib/pocketbase.ts` ersetzen
- **Verifikation:** PocketBase laeuft unter :8090, Admin-UI erreichbar, Dev-Server startet

### 0.2 PocketBase Collections einrichten ✅

- **Ueber die Admin-UI (http://localhost:8090/_/):**
  - `users`-Collection (eingebaut) erweitern um:
    - `rolle` (select: anwalt, richter, gerichtsbeschaeftigter, sonstige)
    - `kanzlei` (text, optional)
    - `reputation_score` (number, default 0)
    - `bewertungen_count` (number, default 0)
  - Collection `saalverlegung` erstellen:
    - `autor` (relation -> users, Pflicht)
    - `gericht_id` (text, Pflicht)
    - `gericht_name` (text, Pflicht)
    - `original_saal` (text, Pflicht)
    - `neuer_saal` (text, Pflicht)
    - `aktenzeichen` (text, optional)
    - `verhandlungsdatum` (text, optional)
    - `verhandlungszeit` (text, optional)
    - `grund` (text, optional)
    - `status` (select: aktiv, aufgehoben, abgelaufen)
  - API-Regeln: Authentifizierte User koennen lesen + erstellen; Autor kann eigene bearbeiten
- **Verifikation:** Collections in Admin-UI sichtbar, API-Endpunkte antworten

### 0.3 Authentifizierung umstellen ✅

- **Dateien:**
  - `src/lib/pocketbase.ts` -- PocketBase Client initialisieren
  - `src/context/AuthContext.tsx` -- Login/Register/Logout auf PocketBase SDK umstellen
  - `src/pages/LoginPage.tsx` -- (nur Import-Aenderungen)
  - `src/pages/RegisterPage.tsx` -- (nur Import-Aenderungen)
  - `src/components/ProtectedRoute.tsx` -- (auf PocketBase authStore umstellen)
- **PocketBase Auth-Besonderheiten:**
  - `pb.collection('users').authWithPassword(email, password)`
  - `pb.collection('users').create({...})` fuer Registrierung
  - `pb.authStore.isValid` fuer Session-Check
  - `pb.authStore.onChange()` fuer reaktive Auth-Updates
- **Verifikation:** Registrierung + Login + Logout funktionieren gegen lokales PocketBase

### 0.4 Saalverlegungen CRUD umstellen ✅

- **Dateien:**
  - `src/hooks/useSaalverlegungen.ts` -- Auf PocketBase SDK umstellen
  - `src/components/SaalverlegungForm.tsx` -- (keine Aenderungen noetig)
  - `src/components/SaalverlegungCard.tsx` -- (keine Aenderungen noetig)
  - `src/pages/DashboardPage.tsx` -- (keine Aenderungen noetig)
  - `src/pages/SaalverlegungErstellenPage.tsx` -- (nur Autor-Referenz anpassen)
- **PocketBase API:**
  - `pb.collection('saalverlegung').getList(1, 50, { sort: '-created' })`
  - `pb.collection('saalverlegung').create({...})`
  - Expand-Option fuer Autor-Daten: `{ expand: 'autor' }`
- **Verifikation:** Verlegung erstellen -> erscheint im Dashboard, Daten in PocketBase Admin sichtbar

### MVP-Ergebnis

Funktionsfaehige App mit:
- PocketBase lokal laufend
- Registrierung / Login (PocketBase Auth)
- Saalverlegung eintragen (nur Gericht + alter Saal + neuer Saal noetig, Rest optional)
- Alle Eintraege chronologisch nach Verhandlungsdatum einsehen (Eintraege ohne Datum am Ende)
- Einfache Navbar

---

## Phase 1 -- Kernfunktionen ✅

**Ziel:** Die App wird praxistauglich durch Filter, Detailansicht und Gerichte-Seeding.

### 1.1 Gerichte in die Datenbank ✅

- **Dateien:**
  - `scripts/seed-gerichte.ts` -- Script das alle 20+ Berliner Gerichte via PocketBase API einfuegt
  - `src/hooks/useGerichte.ts` -- Hook zum Laden der Gerichte
  - `src/components/GerichtSelect.tsx` -- Dropdown mit Gruppierung
- **PocketBase-Setup:**
  - Collection `gerichte` anlegen (name, typ, adresse, plz, stadtteil, aktiv)
  - Seed-Script: `pb.collection('gerichte').create({...})` fuer jedes Gericht
- **Migration:** Formular nutzt `gericht_id` (Relation statt statischem Name)
- **Verifikation:** Alle Gerichte in PocketBase, Dropdown zeigt gruppierte Liste

### 1.2 Filter ✅

- **Dateien:**
  - `src/components/FilterBar.tsx`
  - `src/hooks/useFilteredSaalverlegungen.ts`
- **PocketBase Filter-Syntax:**
  - `pb.collection('saalverlegung').getList(1, 50, { filter: 'gericht_id = "ag-mitte" && status = "aktiv"', sort: '-verhandlungsdatum' })`
- **Filter:** Gericht (oben auf der Seite), Datum (von-bis), Status
- **Sortierung:** Primaer nach Verhandlungsdatum (Faelligkeit), Eintraege ohne Datum am Ende
- **Verifikation:** Filter schraenken Ergebnisse korrekt ein, Sortierung nach Faelligkeit

### 1.3 Detailansicht + Bearbeiten ✅

- **Dateien:**
  - `src/pages/SaalverlegungDetailPage.tsx`
  - Erweiterung `SaalverlegungErstellenPage.tsx` (Bearbeitungsmodus)
- **PocketBase:**
  - `pb.collection('saalverlegung').getOne(id, { expand: 'autor' })`
  - `pb.collection('saalverlegung').update(id, { status: 'aufgehoben' })`
- **Verifikation:** Detail oeffnen, eigene Eintraege bearbeiten/aufheben

### 1.4 UI-Verbesserung ✅

- **Dateien:**
  - `src/components/ui/Button.tsx`, `Input.tsx`, `Card.tsx`, `Badge.tsx`
  - `src/components/Layout.tsx`, `src/components/Sidebar.tsx`
- **Design:** Dunkelblau #1e3a5f, Responsive, Status-Farben
- **Verifikation:** Responsive auf Mobile/Tablet/Desktop

### 1.5 Kalender-Ansicht & Datumssortierung ✅

- **Dateien:**
  - `src/components/CalendarOverview.tsx` -- Monatskalender mit markierten Tagen
  - `src/components/DayMarker.tsx` -- Punkt/Badge pro Tag mit Eintraegen
  - `src/hooks/useCalendarVerlegungen.ts` -- Daten nach Monat laden
  - Anpassung `src/pages/DashboardPage.tsx` -- Kalender oben einbinden
- **Verhalten:**
  - Kalender-Widget oben auf der Dashboard-Seite (oberhalb der Liste, unterhalb des Gerichts-Filters)
  - Tage mit Saalverlegungen werden visuell markiert (Punkt/Anzahl)
  - Klick auf einen Tag filtert die Liste unterhalb auf diesen Tag
  - Ohne Selektion: Alle Eintraege chronologisch nach Verhandlungsdatum sortiert
  - Eintraege ohne Verhandlungsdatum erscheinen in separatem Abschnitt "Ohne Datum"
- **PocketBase:**
  - Monatsabfrage: `pb.collection('saalverlegung').getList(1, 200, { filter: 'verhandlungsdatum >= "2025-03-01" && verhandlungsdatum <= "2025-03-31"', sort: 'verhandlungsdatum' })`
  - Ohne Datum: `filter: 'verhandlungsdatum = ""'`
- **Verifikation:** Kalender zeigt markierte Tage, Klick filtert korrekt, Standard-Sortierung nach Faelligkeit

---

## Phase 2 -- Soziale Funktionen ✅

**Ziel:** Nutzerprofil und Reputationssystem.

### 2.1 Nutzerprofil ✅

- **Dateien:**
  - `src/pages/ProfilPage.tsx` (Route `/profil/:id`)
  - `src/pages/MeinProfilPage.tsx`
- **PocketBase:**
  - `pb.collection('users').getOne(id)` -- Profildaten
  - `pb.collection('saalverlegung').getList(1, 50, { filter: 'autor = "userId"' })` -- Eintraege des Nutzers
- **Verifikation:** Profil aufrufbar, Eintraege sichtbar

### 2.2 Bewertungssystem ✅

- **PocketBase-Setup:**
  - Collection `bewertungen` anlegen (bewerter -> users, bewerteter -> users, wert 1-5, kommentar)
  - Unique-Regel: Ein Nutzer kann einen anderen nur einmal bewerten
- **Dateien:**
  - `src/components/BewertungForm.tsx`
  - `src/components/BewertungenListe.tsx`
  - `src/hooks/useBewertungen.ts`
  - `src/hooks/useReputation.ts`
- **Verifikation:** Bewertung abgeben, Score aktualisiert

### 2.3 Reputations-Badge ✅

- **Dateien:** `src/components/ReputationBadge.tsx`
- **Stufen:** Neu (0-2), Verifiziert (3-9), Vertrauenswuerdig (10+)
- **Verifikation:** Badge-Stufe aendert sich korrekt

---

## Phase 3 -- Echtzeit und erweiterte Features ✅

**Ziel:** Live-Updates und erweiterte Suche.

### 3.1 Realtime-Updates ✅

- **Dateien:**
  - `src/hooks/useRealtimeSaalverlegungen.ts`
  - `src/components/ui/Toast.tsx`
- **PocketBase Realtime:**
  - `pb.collection('saalverlegung').subscribe('*', callback)` -- SSE-basiert
  - Events: create, update, delete
  - Kein WebSocket noetig -- PocketBase nutzt Server-Sent Events
- **Verifikation:** Neuer Eintrag in Fenster A erscheint live in Fenster B

### 3.2 Erweiterte Suche ✅

- **Neue Filter:** Freitext (Aktenzeichen), Gerichtstyp, Mehrfachauswahl
- **URL-Persistenz:** Filter als URL-Parameter
- **Verifikation:** Filterbare URLs teilbar

### 3.3 Meine Eintraege ✅

- **Dateien:** `src/pages/MeineEintraegePage.tsx`
- **Verifikation:** Nur eigene Eintraege, Schnell-Bearbeitung

---

## Phase 4 -- Deployment (PocketBase)

**Ziel:** App oeffentlich erreichbar mit PocketBase als Backend.

### 4.1 PocketBase Deployment

- **Optionen:**
  - **fly.io** -- PocketBase als einzelner Container (empfohlen fuer Prototyp)
  - **Hetzner/VPS** -- PocketBase direkt auf einem kleinen Server
  - **Railway** -- Einfaches PocketBase-Hosting
- **Aktionen:**
  - PocketBase mit persistentem Volume deployen
  - HTTPS + Domain konfigurieren
  - Backup-Strategie fuer SQLite-Datei

### 4.2 Frontend Deployment

- **Netlify:**
  - Build: `npm run build`, Publish: `dist`
  - Env-Variable: `VITE_POCKETBASE_URL` auf die oeffentliche PocketBase-URL setzen
  - SPA-Redirect: `/* -> /index.html 200`
- **Verifikation:** App unter Netlify-URL erreichbar, Auth + DB funktional

### 4.3 Feinschliff

- Loading-States, leere Zustaende, Fehlerbehandlung
- Automatische Ablauferkennung (vergangene Verhandlungsdaten)
- Favicon + Meta-Tags

---

## Phase 5 -- Migration auf Appwrite (optional/spaeter)

**Ziel:** Wechsel von PocketBase auf Appwrite Cloud fuer Skalierbarkeit und managed Hosting.

### 5.1 Abstraktionsschicht einfuehren

- `src/lib/pocketbase.ts` -> `src/lib/backend.ts` (Interface)
- `src/lib/backend-pocketbase.ts` (PocketBase-Implementierung)
- `src/lib/backend-appwrite.ts` (Appwrite-Implementierung)
- Umschalten via Env-Variable `VITE_BACKEND=pocketbase|appwrite`

### 5.2 Appwrite Cloud einrichten

- Projekt erstellen auf cloud.appwrite.io
- Collections analog zu PocketBase anlegen
- Auth (Email/Passwort + OAuth) aktivieren
- Realtime testen

### 5.3 Daten-Migration

- PocketBase-Daten exportieren (Admin-API oder SQLite-Dump)
- In Appwrite importieren (Bulk-Script)
- Nutzer muessen sich neu registrieren (Passwoerter nicht uebertragbar)

### 5.4 Umschalten

- Env-Variable aendern, Frontend neu deployen
- PocketBase-Server abschalten

---

## Phasen-Uebersicht

```mermaid
flowchart LR
    P0["Phase 0<br/>MVP<br/>PocketBase + Login + CRUD"]
    P1["Phase 1<br/>Kern<br/>Filter + Detail + UI"]
    P2["Phase 2<br/>Sozial<br/>Profil + Bewertung"]
    P3["Phase 3<br/>Echtzeit<br/>Realtime + Suche"]
    P4["Phase 4<br/>Deploy<br/>PocketBase + Netlify"]
    P5["Phase 5<br/>Migration<br/>Appwrite Cloud"]

    P0 --> P1 --> P2 --> P3 --> P4 -.->|"optional"| P5
```

---

## Verifikation / DoD je Phase

| Phase | Kernziel | Verifikation | Status |
|---|---|---|---|
| **0 - MVP** | PocketBase + Login + Verlegung erstellen + Liste | User registriert sich, erstellt Verlegung, sieht sie im Dashboard | ✅ |
| **1 - Kern** | Filter + Detail + Bearbeiten + UI + Kalender | Filter schraenkt ein, Detail oeffnet, eigener Eintrag bearbeitbar, Kalender filtert nach Tag | ✅ |
| **2 - Sozial** | Profil + Bewertung + Reputation | Profil zeigt Score, Bewertung aendert Badge-Stufe | ✅ |
| **3 - Echtzeit** | Live-Updates + erweiterte Suche | Neuer Eintrag erscheint live in zweitem Fenster | ✅ |
| **4 - Deploy** | Oeffentlich erreichbar | App funktioniert unter Netlify-URL mit PocketBase-Backend | ⬜ |
| **5 - Migration** | Appwrite statt PocketBase | Alle Features funktionieren identisch mit Appwrite Cloud | ⬜ |

---

## Abhaengigkeiten

- Phase 0 ist Voraussetzung fuer alles
- Phase 1.1 (Gerichte in DB) ist Voraussetzung fuer Phase 1.2 (Filter nach Gericht)
- Phase 2.1 (Profil) ist Voraussetzung fuer Phase 2.2 (Bewertungen)
- Phase 3 (Realtime) ist unabhaengig von Phase 2
- Phase 4 (Deploy) kann parallel zu Phase 2 oder 3 gestartet werden
- Phase 5 (Migration) ist vollstaendig optional und unabhaengig von Phase 4
