# F001 Kanban-Minimalversion

## Ziel und Umfang

Eine einzelne Person öffnet die App und arbeitet sofort auf einem Kanban-Board: Karten anlegen, bearbeiten, löschen und per Drag & Drop (Maus und Tastatur) zwischen und innerhalb von Spalten verschieben. Der Zustand überlebt ein Neuladen des Tabs (`sessionStorage`), nicht das Schließen.

Im Umfang:

- Ein Board mit drei festen Spalten: „To Do“, „In Arbeit“, „Erledigt“.
- Karten mit Titel (Pflicht) und optionaler Beschreibung.
- Anlegen, Bearbeiten, Löschen (sofort, ohne Rückfrage), Verschieben von Karten.
- Unit-Tests der Zustandslogik mit Vitest.

Nicht im Umfang: Spalten anlegen/umbenennen/löschen, weitere Kartenfelder (Fälligkeit, Labels), mehrere Boards, Login, Datenbank, Mehrbenutzerbetrieb, Deployment auf Vercel.

## Geplante Umsetzung

1. **Projekt aufsetzen** mit `create-next-app` (App Router, TypeScript, ESLint, Tailwind CSS) im Projektstamm; `@dnd-kit/core` und `@dnd-kit/sortable` hinzufügen; Vitest als Dev-Abhängigkeit mit Skript `npm test`. Danach `CLAUDE.md` um die tatsächlichen Befehle (dev, build, lint, test) ergänzen.
2. **Datenmodell** (`lib/board-types.ts`) relational, wie in `CLAUDE.md` vorgegeben: `Board { id, columns: Column[] }`, `Column { id, title, position }`, `Card { id, columnId, title, description, position }`. IDs per `crypto.randomUUID()`. Karten liegen flach mit `columnId` und `position` vor (nicht verschachtelt in Spalten) — das entspricht direkt einer späteren `cards`-Tabelle.
3. **Zustandslogik** (`lib/board-reducer.ts`) als reine Funktion mit Aktionen `addCard`, `updateCard`, `deleteCard`, `moveCard`. Nach jedem Verschieben/Löschen werden die `position`-Werte der betroffenen Spalten lückenlos neu durchnummeriert. Als reine Funktion ist sie ohne Browser testbar und bleibt bei der DB-Umstellung unverändert.
4. **Persistenz** (`lib/board-store.ts`): `loadBoard()` liest und validiert den `sessionStorage`-Eintrag; fehlt er oder ist er unlesbar/ungültig, liefert es das Startboard (drei leere Spalten). `saveBoard(board)` schreibt; ein Speicherfehler (z. B. Kontingent voll) wird abgefangen und in der Konsole gemeldet, die App läuft mit dem In-Memory-Zustand weiter. Einzige Stelle mit Speicherzugriff.
5. **Hydration:** `sessionStorage` existiert nur im Browser. Das Board wird als Client-Komponente gerendert und lädt den gespeicherten Zustand erst nach dem Mounten; bis dahin wird nichts bzw. ein leerer Platzhalter gezeigt. So entsteht kein Hydration-Mismatch zwischen Server- und Client-Render.
6. **UI-Komponenten:** `Board` hält `useReducer`, speichert bei jeder Zustandsänderung über `saveBoard` und stellt den `DndContext` bereit (Pointer- und Keyboard-Sensor). `Column` ist eine Sortable-Liste mit Formular „Karte hinzufügen“. `Card` zeigt Titel/Beschreibung, Bearbeiten inline, Löschen per Button sofort ohne Rückfrage. Leere bzw. nur aus Leerzeichen bestehende Titel werden nicht angenommen.
7. **Styling:** schlicht mit Tailwind CSS.
8. **Tests:** Vitest-Unit-Tests für `lib/board-reducer.ts` (Anlegen, Bearbeiten, Löschen, Verschieben innerhalb und zwischen Spalten, Neunummerierung der Positionen, Ablehnung leerer Titel) und für die Validierung in `loadBoard` (fehlender/ungültiger Eintrag → Startboard). UI und Drag & Drop werden manuell geprüft.

## Betroffene Codebereiche

Alle Pfade sind geplant; App-Code existiert noch nicht.

- `package.json`, Next.js- und Tailwind-Konfiguration — neu durch `create-next-app`, plus `@dnd-kit/*` und Vitest.
- `vitest.config.ts` — Test-Konfiguration.
- `app/layout.tsx`, `app/page.tsx` — Seite rendert das Board.
- `components/Board.tsx` — Zustand, Persistenz-Aufruf, Drag-&-Drop-Kontext.
- `components/Column.tsx` — Spalte mit sortierbarer Kartenliste und Formular zum Anlegen.
- `components/Card.tsx` — Anzeige, Inline-Bearbeitung, Löschen, Drag-Handle.
- `lib/board-types.ts` — Typen `Board`, `Column`, `Card`.
- `lib/board-reducer.ts` — reine Zustandslogik.
- `lib/board-store.ts` — `loadBoard` / `saveBoard` über `sessionStorage`.
- `lib/board-reducer.test.ts` — Unit-Tests der Zustandslogik.
- `lib/board-store.test.ts` — Unit-Tests der Validierung beim Laden.
- `CLAUDE.md` — Befehle ergänzen.

## Offene Fragen

Keine offenen Fragen.

## Abnahmekriterien (Definition of Done)

- [x] Beim ersten Öffnen der App in einem neuen Tab zeigt sie drei leere Spalten „To Do“, „In Arbeit“, „Erledigt“.
- [x] Gibt man in einer Spalte einen Titel ein und bestätigt, erscheint die Karte am Ende dieser Spalte.
- [x] Versucht man, eine Karte mit leerem oder nur aus Leerzeichen bestehendem Titel anzulegen oder so zu speichern, wird keine Karte angelegt bzw. die Änderung nicht übernommen.
- [x] Bearbeitet man Titel und Beschreibung einer Karte und speichert, zeigt die Karte die neuen Werte; eine leere Beschreibung ist erlaubt.
- [x] Klickt man bei einer Karte auf Löschen, verschwindet sie sofort ohne Rückfrage und die Reihenfolge der übrigen Karten bleibt erhalten.
- [x] Zieht man eine Karte mit der Maus in eine andere Spalte an eine bestimmte Stelle, steht sie danach genau dort; die Reihenfolge der anderen Karten in beiden Spalten bleibt erhalten.
- [x] Zieht man eine Karte innerhalb ihrer Spalte, ändert sich nur die Reihenfolge in dieser Spalte.
- [x] Ohne Maus: Mit Tab fokussiert man eine Karte, nimmt sie mit Leertaste auf, verschiebt sie mit Pfeiltasten in eine andere Spalte und legt sie mit Leertaste ab; Escape bricht ab und stellt die Ausgangsposition wieder her.
- [x] Nach Änderungen und Neuladen des Tabs (F5) ist der Board-Zustand unverändert.
- [x] Öffnet man die App in einem neuen Tab, startet sie mit dem leeren Startboard.
- [x] Ist im `sessionStorage` ein ungültiger Wert für das Board gespeichert, startet die App ohne Fehler mit dem leeren Startboard.
- [x] Beim Laden erscheint in der Browser-Konsole keine Hydration-Warnung.
- [x] Nur `lib/board-store.ts` greift auf `sessionStorage` zu (per Suche im Code prüfbar).
- [x] Die Oberfläche ist mit Tailwind CSS gestaltet; es gibt keine weitere Styling-Bibliothek.
- [x] `npm test` führt die Vitest-Tests aus und alle sind grün; sie decken Anlegen, Bearbeiten, Löschen, Verschieben innerhalb und zwischen Spalten, lückenlose Positionen danach, Ablehnung leerer Titel sowie das Laden eines fehlenden oder ungültigen Eintrags ab.
- [x] `npm run build` und `npm run lint` laufen ohne Fehler.
