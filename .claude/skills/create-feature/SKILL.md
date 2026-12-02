---
name: create-feature
description: 'Plane ein neues App-Feature, wenn der Nutzer die nächste Funktion beschreibt, einen Feature-Entwurf anfordert oder create-feature aufruft. Lege in ai_docs/features einen fortlaufend nummerierten Markdown-Plan mit Umsetzung, betroffenen Codebereichen, offenen Fragen und überprüfbaren Abnahmekriterien an.'
---

# App-Feature planen

Erstelle aus der Beschreibung einen Feature-Plan, den der Nutzer prüfen und später als Grundlage für die Umsetzung verwenden kann. Behandle den Aufruf als Planungsauftrag. Beginne mit Änderungen am App-Code erst, wenn der Nutzer die Umsetzung beauftragt.

## Vorschlag ausarbeiten

1. Halte fest, wer die Funktion braucht, welches Verhalten erwartet wird und welche Anforderungen der Nutzer bereits festgelegt hat. Kläre vorab nur, um welches Feature es geht, falls sich aus der Anfrage noch keine konkrete Funktion ableiten lässt.
2. Lies die für das Feature relevanten Projektanweisungen, vorhandenen Feature-Pläne und zulässigen Stellen im Code. Ermittle, welche Teile der App wiederverwendet oder geändert werden können. Fehlt der App-Code, beschreibe die voraussichtlich betroffenen Komponenten und kennzeichne sie als geplant.
3. Empfehle einen Umsetzungsweg mit nachvollziehbarer Begründung. Beschreibe den vorgesehenen Ablauf und die dafür nötigen Änderungen. Berücksichtige Fehlerfälle, Abhängigkeiten und Einschränkungen, soweit sie den Vorschlag beeinflussen.
4. Halte Entscheidungen, die der Nutzer noch treffen muss, direkt im Entwurf fest. Nenne bei jeder Frage, was von der Antwort abhängt. Kennzeichne Annahmen, mit denen du den Vorschlag vorläufig ausarbeitest. Wenn der Nutzer Fragen zu einem bestehenden Entwurf beantwortet, aktualisiere denselben Plan samt betroffener Abnahmekriterien.

## Plan speichern

- Verwende `ai_docs/features/F<nummer>_<feature-name>.md` relativ zum Projektstamm. Formatiere die Nummer mit mindestens drei Stellen und den kurzen Feature-Namen klein mit Bindestrichen, etwa `F001_dunkelmodus.md`.
- Beginne bei `001`, wenn es noch keinen nummerierten Plan gibt. Verwende sonst die höchste vorhandene Nummer plus eins, unabhängig von Lücken oder der Länge der Nummer. Lege den Zielordner bei Bedarf an.
- Prüfe vor dem Anlegen, ob es bereits einen Plan für das Feature gibt, und behalte bei einer Überarbeitung dessen Pfad bei. Prüfe für einen neuen Plan die nächste Nummer unmittelbar vor dem Schreiben und lege die Datei ohne Überschreiben an. Ermittle bei einer Kollision die Nummer erneut.

## Aufbau des Dokuments

```markdown
# F<nummer> <Feature-Titel>

## Ziel und Umfang

<Beschreibe das erwartete Verhalten und den Nutzen. Grenze den Umfang ein, wenn das für die Umsetzung entscheidend ist.>

## Geplante Umsetzung

<Beschreibe den empfohlenen Ablauf, die wesentlichen Änderungen und ihren Grund. Kennzeichne vorläufige Annahmen.>

## Betroffene Codebereiche

- <Vorhandener Pfad oder geplante Komponente und die dort vorgesehene Änderung>

## Offene Fragen

- <Frage an den Nutzer und die davon abhängige Entscheidung>

## Abnahmekriterien (Definition of Done)

- [ ] <Ausgangslage und Handlung mit beobachtbarem Ergebnis>
```

Liste die offenen Fragen mit dem größten Einfluss auf den Vorschlag zuerst. Schreibe `Keine offenen Fragen.`, wenn alle nötigen Entscheidungen getroffen sind. Formuliere die Abnahmekriterien als überprüfbare Checkboxen. Gib je Kriterium an, unter welchen Bedingungen welches Ergebnis zu prüfen ist. Decke den regulären Ablauf und relevante Rand- und Fehlerfälle ab. Weise bei Kriterien, deren genaue Erwartung von einer offenen Frage abhängt, auf diese Abhängigkeit hin.

Verlinke im Chat den gespeicherten Plan und nenne die wichtigsten Entscheidungen, die der Nutzer für den nächsten Schritt treffen muss.
