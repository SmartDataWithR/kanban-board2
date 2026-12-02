# Product

## Product

Kanban-Board: eine schlanke Web-App, in der ein kleines Team Aufgaben als Karten in drei festen Spalten („To Do“, „In Arbeit“, „Erledigt“) erfasst, bearbeitet und verschiebt.

## Platform

web — Desktop-Browser im Arbeitsalltag zuerst; muss auf Smartphone-Breite benutzbar bleiben.

## Users

Ein kleines Team (z. B. Data/Dev), das seine Aufgaben im Arbeitsalltag plant. Das Board läuft neben anderen Werkzeugen am Desktop; es wird mehrmals täglich kurz geöffnet, um Status zu prüfen, Karten zu verschieben oder neue Aufgaben festzuhalten.

## Product Purpose

Status der Teamarbeit auf einen Blick zeigen und Aufgaben mit minimalem Aufwand erfassen und weiterschieben. Erfolg: eine Karte ist in Sekunden angelegt oder verschoben, und niemand muss suchen, was gerade in Arbeit ist.

## Operating Context

- Kurze, häufige Besuche; schnelles Erfassen schlägt Ausschmückung.
- Bedienung mit Maus und vollständig per Tastatur (Drag & Drop inklusive).
- Systemeinstellung hell oder dunkel wird respektiert.

## Capabilities & Constraints

- Funktionen: Karten mit Titel (Pflicht) und Beschreibung (optional) anlegen, bearbeiten, sofort löschen, per Drag & Drop innerhalb und zwischen Spalten verschieben.
- Drei feste Spalten; keine Labels, Fälligkeiten oder mehreren Boards (bewusst noch nicht entschieden).
- Daten liegen derzeit nur im Browser-Tab (`sessionStorage`); Datenbank und Login sind geplant, aber noch nicht umgesetzt.
- Stack: Next.js (App Router), TypeScript, Tailwind CSS, `@dnd-kit/react`; Deployment auf Vercel.
- Oberflächensprache: Deutsch.

## Brand Commitments

Gollnick-Data-Branding ist verbindlich:

- Farben: Dunkelblau `#2C2C53` (primär), Orange `#C05C37` (sekundär), Weiß `#FFFFFF` (Hintergrund).
- Schriften: Poppins für Überschriften, Lora für Fließtext.
- Logo: stilisiertes „G“ in Dunkelblau mit orangem Akzent; einmal auf der Hauptfläche (Seitenkopf), mindestens 64 px breit, Form und Farben unverändert. Wortmarke ohne Zusatz: `GOLLNICK DATA`.

## Product Principles

1. Erfassen und Verschieben geht vor Darstellung: jede Gestaltungsentscheidung muss den schnellen Arbeitsfluss unterstützen.
2. Status ist auf einen Blick lesbar, ohne Farbe als einziges Unterscheidungsmerkmal.
3. Ruhig und sachlich: Farbe sparsam und mit Bedeutung.
4. Tastatur und Maus sind gleichwertig.

## Accessibility & Inclusion

WCAG 2.2 AA: Kontraste, sichtbarer Fokus, vollständige Tastaturbedienung, `prefers-reduced-motion` respektieren.
