# Saalverlegung Berlin

Eine Webanwendung für Rechtsanwälte, Gerichtsangehörige und andere Beteiligte zur zentralen Mitteilung und Übersicht von kurzfristigen Saalverlegungen bei Verhandlungen an Berliner Gerichten.

## ✨ Funktionen

- **Authentifizierung:** Sichere Anmeldung und Registrierung.
- **Saalverlegungen melden:** Eintragen von alten und neuen Sälen, Aktenzeichen, Datum/Uhrzeit und Begründung.
- **Übersicht & Filterung:** Übersichtliche Darstellung aller Einträge, filterbar nach Gericht, Status, Datum und Volltext.
- **Echtzeit-Updates:** Live-Aktualisierung (Realtime SSE) der Einträge bei Änderungen durch andere Nutzer.
- **Kalender-Ansicht:** Visueller Kalender zur schnellen Navigation zu Verhandlungstagen.
- **Reputationssystem:** Gegenseitiges Bewerten von Nutzern zur Steigerung der Vertrauenswürdigkeit (Neu, Verifiziert, Vertrauenswürdig).
- **Kommentarfunktion:** Andere Nutzer können zu einer gemeldeten Saalverlegung Kommentare hinterlassen.

## 🛠 Tech-Stack

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router
- **Backend:** PocketBase (lokal, SQLite) mit integrierter Authentifizierung und Realtime API (SSE).

## 🚀 Lokale Entwicklung

### Voraussetzungen

- Node.js (v18+)
- npm

### Installation & Start

1. **Repository klonen:**
   ```bash
   git clone https://github.com/0kk02k/Saalverlegung.git
   cd Saalverlegung
   ```

2. **Abhängigkeiten installieren:**
   ```bash
   npm install
   ```

3. **PocketBase Server starten:**
   (In einem separaten Terminal im Projekt-Root ausführen)
   ```bash
   ./pocketbase/pocketbase serve
   ```
   *Die Admin-UI ist unter `http://localhost:8090/_/` erreichbar.*

4. **Frontend-Entwicklungsserver starten:**
   ```bash
   npm run dev
   ```
   *Die Webapp ist unter `http://localhost:5173` erreichbar.*

## 📝 Lizenz

Dieses Projekt ist für den internen/privaten Gebrauch konzipiert. Alle Rechte vorbehalten.
