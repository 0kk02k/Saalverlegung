# 🏛️ Saalverlegung Berlin

**Saalverlegung Berlin** is a real-time collaborative platform for lawyers, court officials, and legal professionals to track and report short-term courtroom relocations across Berlin's judicial system. It bridges the information gap caused by spontaneous scheduling changes in courtrooms.

---

## ✨ Features

- **Real-Time Updates**: Instant synchronization of relocation reports using PocketBase SSE (Server-Sent Events).
- **Comprehensive Reporting**: Log old/new courtrooms, case numbers, dates, times, and specific reasons for changes.
- **Advanced Filtering**: Quickly find relevant cases by court house, status, date, or full-text search.
- **Calendar Navigation**: Intuitive calendar view for fast navigation to specific trial days.
- **Reputation System**: Peer-to-peer verification (New, Verified, Trustworthy) to ensure the reliability of reported data.
- **Community Interaction**: Integrated commenting system for additional context on specific relocations.
- **Secure Authentication**: Built-in user management and profile security.

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), TypeScript, [Vite](https://vitejs.dev/), [Tailwind CSS 4](https://tailwindcss.com/)
- **Backend**: [PocketBase](https://pocketbase.io/) (Go-based backend with SQLite)
- **Deployment**: Configured for Netlify and local hosting.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18+)
- [PocketBase executable](https://pocketbase.io/docs/) for your OS (included in `/pocketbase`)

### Installation & Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/0kk02k/Saalverlegung.git
   cd Saalverlegung
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start PocketBase Server**
   Run this in a separate terminal:
   ```bash
   ./pocketbase/pocketbase serve
   ```
   *Admin UI available at `http://localhost:8090/_/`*

4. **Start Frontend Server**
   ```bash
   npm run dev
   ```
   *Web app available at `http://localhost:5173`*

---

## 🛡️ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Ensuring judicial transparency through community collaboration.*
