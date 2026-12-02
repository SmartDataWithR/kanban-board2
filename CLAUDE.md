# Kanban-Board

Kanban-Board-Web-App, später von mehreren Personen genutzt. Deployment über Vercel.

## Stack

- **Next.js (App Router) + TypeScript.** Gewählt statt Vite + React, weil eine Datenbank folgt: Server-Code (Server Actions / Route Handlers) lebt dann im selben Projekt, und Vercel betreibt Next.js ohne Zusatzkonfiguration.
- **Drag & Drop: `@dnd-kit/react`** (neue API mit `DragDropProvider`/`useSortable`, nicht das ältere `@dnd-kit/core`). Bedienbarkeit per Tastatur gehört zum Feature, nicht zur Kür. Während eines Drags hält `components/Board.tsx` eine vorläufige Kartenreihenfolge und übergibt sie erst beim Ablegen als `moveCard` an den Reducer. Eine Karte bekommt als sortable `group` die Spalte, in der sie gerade gerendert wird, nicht `card.columnId` — sonst scheitert das Ziehen zwischen Spalten mit der Maus.
- **Board nur im Browser rendern:** `components/ClientBoard.tsx` lädt das Board mit `ssr: false`, weil der Anfangszustand aus `sessionStorage` kommt. So gibt es keinen Hydration-Mismatch.
- **Gestaltung:** `PRODUCT.md` (Produktkontext) und `DESIGN.md` (Gestaltungssystem „Karteikasten“, Gollnick-Data-Branding, hell + dunkel) sind verbindlich. Farben, Schriften, Radien nur über die Tokens in `app/globals.css`, keine Rohwerte in Komponenten. UI-Arbeit läuft über den Projekt-Skill `impeccable`.

@AGENTS.md

## Befehle

- `npm run dev` — Dev-Server (Port 3000, weicht bei Belegung aus)
- `npm test` — Vitest-Unit-Tests (`lib/*.test.ts`)
- `npm run lint` — ESLint
- `npm run build` — Produktions-Build

## Persistenz

Aktuell: Board-Zustand im Browser, `useReducer` in einer Client-Komponente, gespeichert in `sessionStorage`. Daten sind pro Tab und gehen beim Schließen verloren — für den Prototyp gewollt.

Geplant: Postgres (z. B. Neon über den Vercel Marketplace) mit Drizzle; Login per Auth.js + GitHub, sobald mehrere Personen ein gemeinsames Board nutzen.

Regeln, damit der Umstieg auf die DB eine lokale Änderung bleibt:

- **Ein Persistenz-Modul** (`lib/board-store.ts`, `loadBoard` / `saveBoard`) ist die einzige Stelle, die Speicher anspricht. Komponenten lesen und schreiben ausschließlich darüber.
- **Datenmodell relational denken:** `Board → Column[] → Card[]`, stabile IDs, explizite Positionsfelder für die Reihenfolge. Es soll 1:1 auf Tabellen abbildbar sein.

## Bewusst verworfen

Daten über Git/GitHub-API speichern: Vercel-Functions haben kein persistentes Dateisystem, und für Board-Daten ist eine DB der passendere Speicher.
