# F002 Visuelles Redesign mit impeccable

## Ziel und Umfang

Das Kanban-Board aus F001 funktioniert, sieht aber aus wie ein Standard-Gerüst (graue Spalten, Systemschrift, kaum Hierarchie). Ziel ist eine eigenständige, ruhige und hochwertige Oberfläche für Menschen, die täglich mit dem Board arbeiten: Karten schnell erfassen, Status auf einen Blick erkennen, Karten sicher verschieben. Die Überarbeitung erfolgt mit dem Projekt-Skill `impeccable` (`.claude/skills/impeccable/`).

Im Umfang:

- Produktkontext (`PRODUCT.md`) und Gestaltungssystem (`DESIGN.md`) über `impeccable` festhalten, damit spätere Features denselben Stil treffen.
- Neue visuelle Gestaltung aller bestehenden Oberflächen: Seitenkopf, Spalten, Karten, Formular „Karte hinzufügen“, Bearbeiten-Modus, leere Spalten, Zustand beim Ziehen und Ablegen.
- Farben, Schrift, Abstände und Radien als Design-Tokens in `app/globals.css` (Tailwind `@theme`), statt verstreuter Einzelwerte in den Komponenten.
- Sichtbarer Tastaturfokus, ausreichende Kontraste, funktionierende Darstellung auf Smartphone-Breite.

Nicht im Umfang: neue Funktionen (Labels, Fälligkeiten, Spalten bearbeiten, mehrere Boards), Änderungen am Datenmodell, an `lib/` oder an der Speicherung, Login, Datenbank, Marketing- oder Landingpage.

## Geplante Umsetzung

Der Ablauf folgt dem Vorgehen, das `impeccable` vorschreibt. Die Oberfläche ist eine Arbeits-App, also gilt der Modus **Operate**: Lesbarkeit, Konsistenz und schnelles Erfassen gehen vor Effekt; die Marke zeigt sich in präzisen Details.

1. **Kontext laden:** `.claude/skills/impeccable/scripts/impeccable context` ausführen. Beim ersten Aufruf lädt das Startskript ein Programm von den GitHub-Releases von `pbakaus/impeccable` herunter (per SHA-256 geprüft). Schlägt das unter Windows fehl, arbeitet der Skill laut eigener Anleitung ohne das Programm weiter und liest `PRODUCT.md`/`DESIGN.md` direkt; dann entfallen die automatischen Screenshot- und Audit-Befehle und werden durch die bestehende Playwright-Prüfung ersetzt.
2. **`/impeccable init` → `PRODUCT.md`:** kurzes Interview (höchstens drei Fragen pro Runde) zu Nutzern, Zweck und festen Vorgaben. Die Antworten zu den offenen Fragen unten fließen direkt ein.
3. **Visuelle Richtung festlegen → `DESIGN.md`:** Da es noch keine bewusst gestaltete Optik gibt, ist das ein **Redesign** (neue visuelle Welt), keine Verfeinerung des jetzigen Aussehens. `impeccable` leitet die Richtung aus dem Umfeld der Zielgruppe ab und schreibt Farbpalette, Schriften, Abstände und Komponentenregeln in `DESIGN.md`. Die Richtung wird dir vor dem Umbau zur Freigabe gezeigt.
4. **Umsetzen:** Tokens in `app/globals.css`, Schriften über `next/font` in `app/layout.tsx`, dann die Komponenten `Board`, `Column`, `Card` und `app/page.tsx` umstellen. Struktur, Texte, Bedienung, ARIA-Beschriftungen und Drag-&-Drop-Logik bleiben unverändert; geändert werden nur Markup-Details und Klassen, die für die Gestaltung nötig sind.
5. **Prüfen:** `/impeccable audit` (Barrierefreiheit, Responsivität, Performance) und `/impeccable critique` auf die fertige Seite; Befunde beheben, abschließend `/impeccable polish`. Zusätzlich die bestehende Browser-Prüfung aus F001 erneut laufen lassen, damit keine Funktion verloren geht.

**Annahmen (vorläufig, bis die offenen Fragen beantwortet sind):**

- Kein bestehendes Branding ist verbindlich; `impeccable` darf eine eigene Richtung vorschlagen.
- Nur ein helles Erscheinungsbild; das derzeit halb eingebaute Dunkel-Schema in `app/globals.css` (setzt nur Hintergrund und Text, die Komponenten bleiben hell) wird entfernt statt ausgebaut.
- Kein Konto bei impeccable (`npx impeccable login`); die Befehle laufen lokal.
- Bewegung nur dezent (Übergänge beim Ziehen, Hover, Fokus) und abgeschaltet bei `prefers-reduced-motion`.

## Betroffene Codebereiche

- `PRODUCT.md`, `DESIGN.md` (neu, Projektstamm) — Produktkontext und Gestaltungssystem von `impeccable`.
- `app/globals.css` — Design-Tokens (Farben, Schrift, Radien, Schatten) im Tailwind-`@theme`; Dunkel-Schema je nach Entscheidung entfernen oder ausbauen.
- `app/layout.tsx` — Schriften über `next/font` austauschen.
- `app/page.tsx` — Seitenkopf und Seitenlayout.
- `components/Board.tsx` — Spaltenraster, Abstände, Darstellung auf schmalen Bildschirmen.
- `components/Column.tsx` — Spaltenkopf mit Zähler, leerer Zustand, Hervorhebung als Ablageziel, Formular „Karte hinzufügen“.
- `components/Card.tsx` — Kartenaufbau, Griff zum Ziehen, Aktionen Bearbeiten/Löschen, Bearbeiten-Modus, Zustand beim Ziehen.
- `CLAUDE.md` — Verweis auf `PRODUCT.md`/`DESIGN.md` als verbindliche Gestaltungsquelle ergänzen.
- `lib/` — keine Änderung.

## Offene Fragen

- **Gibt es eine verbindliche Markenvorgabe?** Zum Beispiel das Gollnick-Data-Branding (Farben, Schrift, Logo), für das es einen eigenen Skill gibt. Davon hängt ab, ob `impeccable` eine neue visuelle Welt entwirft oder die Markenvorgaben als festes Briefing übernimmt. Annahme: keine Vorgabe.
- **Welche Stimmung soll das Board haben?** Etwa „ruhig und sachlich wie ein Notizbuch“, „kräftig und farbig wie eine Pinnwand“ oder „technisch-präzise“. Bestimmt Palette, Schriften und wie stark die Spalten farblich unterschieden werden. Annahme: ruhig und sachlich, Farbe sparsam zur Statusunterscheidung.
- **Dunkelmodus: entfernen, beibehalten oder richtig ausbauen?** Davon hängt ab, ob alle Tokens doppelt definiert und beide Varianten geprüft werden müssen. Annahme: nur hell, halbfertiges Dunkel-Schema entfernen.
- **Darf `impeccable` ein Konto nutzen (`npx impeccable login`)?** Davon hängt ab, ob Critique- und Audit-Ergebnisse bei impeccable gespeichert werden. Annahme: nein, nur lokal.

## Abnahmekriterien (Definition of Done)

- [x] `PRODUCT.md` und `DESIGN.md` liegen im Projektstamm; `DESIGN.md` beschreibt Palette, Schriften, Abstände und Komponentenregeln, und die umgesetzte Oberfläche entspricht diesen Werten.
- [x] Die visuelle Richtung wurde dir vor dem Umbau der Komponenten gezeigt und von dir freigegeben.
- [x] Farben, Schriften, Radien und Schatten kommen aus Tokens in `app/globals.css`; in den Komponenten stehen keine festen Farbwerte (z. B. `#…` oder `bg-[…]`) mehr (per Suche prüfbar).
- [x] Beim Öffnen auf 1440 px Breite sind die drei Spalten nebeneinander, Spaltentitel und Kartenzahl auf einen Blick erkennbar, und die Spalten sind visuell unterscheidbar (Ausprägung abhängig von Frage „Stimmung“).
- [x] Auf 375 px Breite gibt es keinen waagerechten Seiten-Scroll; alle Bedienelemente sind erreichbar und mindestens 44 × 44 px groß oder ausreichend weit voneinander entfernt.
- [x] Mit der Tab-Taste ist auf jedem fokussierten Element (Ziehgriff, Bearbeiten, Löschen, Eingabefelder, Buttons) ein deutlich sichtbarer Fokusrahmen zu sehen.
- [x] Alle Text-/Hintergrund-Kombinationen erreichen mindestens WCAG AA (4,5:1 für normalen Text, 3:1 für große Schrift und Bedienelemente-Ränder).
- [x] Eine leere Spalte zeigt einen gestalteten Leer-Zustand statt einer leeren Fläche; beim Ziehen über eine Spalte ist sie klar als Ablageziel hervorgehoben.
- [x] Die gezogene Karte ist während des Ziehens sichtbar abgehoben; mit aktivierter Einstellung „Bewegung reduzieren“ (`prefers-reduced-motion`) laufen keine Übergangsanimationen.
- [x] Im Bearbeiten-Modus sind Titel- und Beschreibungsfeld sowie Speichern/Abbrechen klar als Formular erkennbar; die Ablehnung eines leeren Titels funktioniert wie in F001.
- [x] Das Erscheinungsbild ist bei hellem und dunklem Systemschema konsistent: entweder immer hell oder vollständig dunkel gestaltet, nie gemischt (abhängig von Frage „Dunkelmodus“).
- [x] Alle Funktionen aus F001 funktionieren unverändert: Die Browser-Prüfung (Anlegen, Bearbeiten, Löschen, Ziehen mit Maus innerhalb und zwischen Spalten, Tastatur-Ziehen mit Escape-Abbruch, Neuladen, ungültiger Speicher, neuer Tab, keine Hydration-Warnung) besteht 14 von 14.
- [ ] `/impeccable audit` und `/impeccable critique` melden keine offenen Befunde mit hoher Priorität; behobene und bewusst offen gelassene Befunde sind im Abschlussbericht genannt. Läuft das impeccable-Programm unter Windows nicht, werden Kontraste, Fokus und 375-px-Ansicht stattdessen per Screenshot und Playwright geprüft.
- [x] Gestaltung nur mit Tailwind CSS und `next/font`; keine weitere Styling- oder UI-Bibliothek in `package.json`.
- [x] `npm test`, `npm run lint` und `npm run build` laufen ohne Fehler.
