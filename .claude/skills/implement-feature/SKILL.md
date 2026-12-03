---
name: implement-feature
description: 'Setze eine bestehende Feature-Spec aus ai_docs/features/F<NNN>_<name>.md nach striktem TDD (RED-GREEN-REFACTOR) um, wenn der Nutzer ein geplantes Feature umsetzen lassen will, eine Spec-Nummer oder einen Spec-Pfad zur Umsetzung nennt oder implement-feature aufruft. Hakt erfüllte Punkte in der Spec ab und committet pro Anforderung. Schreibt keine neuen Specs (dafür create-feature).'
---

# Feature nach Spec umsetzen

Setze genau das um, was in der Spec steht, testgetrieben und in kleinen Commits. Die Spec ist der Vertrag: Lücken meldest du zurück, statt sie zu füllen.

## 1. Spec identifizieren

- Bilde Nummer, Name oder Pfad des Nutzers auf eine Datei in `ai_docs/features/` ab (Format `F<NNN>_<name>.md`, siehe Skill `create-feature`).
- Mehrere Treffer oder keine Angabe: nachfragen, welche Spec gemeint ist. Nicht raten.

## 2. Spec validieren (Pflicht-Gate)

Prüfe vor der ersten Code-Zeile:

- **Anforderungen:** Abschnitt „Anforderungen“ mit konkreten Checkbox-Punkten. Fehlt er, gelten die Checkboxen unter „Abnahmekriterien (Definition of Done)“ als Anforderungen.
- **Tests:** Abschnitt „Tests“ mit konkreten Testfällen, je Fall Ebene (Unit/Integration/E2E) und Runner.
- **Definition of Done:** Abschnitt „Abnahmekriterien (Definition of Done)“ ist vorhanden.

Ist einer davon leer, zu vage („Tests schreiben“), voller Platzhalter oder widersprüchlich: abbrechen, den fehlenden Abschnitt benennen und auf `/create-feature` verweisen. Keine Anforderungen erfinden, keine Lücken interpretieren, keine eigenen Tests ausdenken.

Bereits abgehakte Punkte (`- [x]`) gelten als fertig und bleiben unangetastet, außer der Nutzer verlangt es.

## 3. Scope festlegen

- Ändere nur Dateien und Komponenten, die unter „Betroffene Codebereiche“ stehen, plus die zugehörigen Testdateien.
- Wird weiterer Code nötig (z. B. eine fehlende Abhängigkeit oder eine Datei außerhalb der Liste): prüfen, ob das noch im Sinne der Spec ist. Im Zweifel den Nutzer fragen. Jede Änderung außerhalb des Scopes vorher ankündigen.
- Projektregeln aus `CLAUDE.md` gelten weiter, u. a.: Speicherzugriff nur über `lib/board-store.ts`, Gestaltung nur über die Tokens in `app/globals.css`, UI-Arbeit über den Skill `impeccable`, Next.js-APIs gegen `node_modules/next/dist/docs/` prüfen.

## 4. TDD-Zyklus pro Anforderung

Arbeite die Anforderungen in der Reihenfolge der Spec ab. Für jede:

1. **RED:** Den zugehörigen Test aus dem Abschnitt „Tests“ schreiben, mit dem dort genannten Runner. Standard im Projekt: Vitest, Dateien `lib/*.test.ts` neben dem getesteten Modul.
2. **Fehlschlag verifizieren:** Den Test tatsächlich ausführen (`npx vitest run <datei>`) und prüfen, dass er aus dem erwarteten Grund fehlschlägt, nicht wegen eines Tipp- oder Importfehlers.
3. **GREEN:** Minimalen Code schreiben, der genau diesen Test erfüllt. Kein Over-Engineering, keine Zusatz-Features.
4. **Erfolg verifizieren:** Den Test erneut ausführen.
5. **REFACTOR:** Aufräumen, danach die volle Suite laufen lassen (`npm test`, bei Codeänderungen zusätzlich `npm run lint`).
6. **Checkbox abhaken:** `- [ ]` → `- [x]` für diese Anforderung in der Spec.
7. **Commit:** Code, Test und Spec-Änderung gemeinsam committen, Message auf Deutsch mit Bezug zur Spec, z. B. `feat(F003): Karten nach Fälligkeit sortieren`. Nur die Dateien dieser Anforderung stagen, keine fremden uncommitteten Änderungen.

Bugfix-Specs: Schritt 1 ist immer ein Regressionstest, der den Bug reproduziert und fehlschlägt. Erst danach der Fix.

Anforderungen, die sich nicht automatisiert testen lassen (z. B. reines Styling oder Tastaturbedienung ohne E2E-Runner in der Spec): nur umsetzen, wenn die Spec dafür eine Prüfmethode nennt. Sonst als offenen Punkt melden.

Bei großen Specs nach jeder Anforderung kurz den Zwischenstand melden.

## 5. Definition of Done abgleichen

Melde das Feature erst als abgeschlossen, wenn:

- alle Anforderungs-Checkboxen abgehakt sind,
- alle DoD-Punkte erfüllt sind,
- die komplette in der Spec genannte Testsuite grün läuft, nicht nur die neuen Tests (mindestens `npm test`, `npm run lint`; `npm run build`, wenn die DoD es verlangt).

Ist ein Punkt nicht erreichbar: offen lassen, unter „Offene Fragen“ in der Spec mit Begründung ergänzen und dem Nutzer ausdrücklich melden. Nie stillschweigend überspringen.

## 6. Abschlussbericht

Melde auf Deutsch:

- umgesetzte Anforderungen (Verweis auf die Checkboxen),
- neue Tests (Datei + Kurzbeschreibung),
- erstellte Commits (Hash + Message),
- ob alle DoD-Punkte erfüllt sind oder was offen blieb und warum.

## Grenzen

- Kein Produktivcode, bevor der passende Test geschrieben und als fehlschlagend verifiziert ist.
- Nichts umsetzen, was nicht in der Spec steht, auch nichts „Naheliegendes“. Stattdessen als offene Frage zurückmelden.
- Keine neue Spec schreiben (dafür `/create-feature`), kein Review fremden Codes, kein Push, Deploy oder Merge.
