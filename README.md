# Teilnehmerliste für Mitgliederversammlungen
 
![Tests](https://github.com/Koscha91/Mitgliederversammlung-Teilnehmerliste/actions/workflows/test.yml/badge.svg)

**[Live-Demo ausprobieren](https://koscha91.github.io/Mitgliederversammlung-Teilnehmerliste/)**
 
Kleine Webanwendung, mit der sich die Anwesenden einer Mitgliederversammlung am Eingang schnell erfassen lassen – mit laufender Übersicht, wie viele Mitglieder und Stimmberechtigte anwesend sind.
 
![Screenshot der Anwendung](docs/screenshot.png)
 
## Funktionen
 
- Teilnehmer erfassen (Vorname, Nachname, Mitglied, Wahlberechtigt) mit Formularvalidierung
- Stimmrecht nur für Mitglieder: bei „Mitglied: Nein“ wird „Wahlberechtigt“ automatisch gesperrt
- Duplikatprüfung (unabhängig von Groß-/Kleinschreibung und Leerzeichen)
- Tabelle sortiert nach Nachname und Vorname, Umlaute nach deutschen Regeln
- Statistik: Anwesende, Mitglieder, Wahlberechtigte
- Speicherung im `localStorage`, gespeicherte Daten werden beim Laden geprüft
- Tabelle leeren mit Sicherheitsabfrage (Bootstrap-Modal)
 
## Technik
 
- **TypeScript** (strict), **Vite**, **SCSS**, **Bootstrap 5**
- **Vitest** – Unit-Tests für die Fachlogik
- **GitHub Actions** – Tests und Typprüfung laufen bei jedem Push auf `main` und bei jedem Pull Request automatisch
- Aufbau in getrennten Modulen:
  - `participant.ts` – Typen und reine Fachlogik (Duplikate, Sortierung, Statistik, Type Guard)
  - `participantStorage.ts` – Laden, Speichern und Löschen im `localStorage`
  - `main.ts` – Oberfläche und Event-Handling
 
Eingesetzte Konzepte u. a.: eigene Typen, Type Guards (`value is Participant`), Generics, Narrowing mit `typeof`/`in`/`instanceof`, reine Funktionen, `<template>`-Elemente, Event Delegation.
 
## Starten
 
Voraussetzung: Node.js 24 (siehe `.nvmrc`)
 
```bash
npm install
npm run dev       # Entwicklungsserver
npm test          # Tests im Watch-Modus
npx vitest run    # Tests einmalig ausführen
npm run build     # Tests, Typprüfung und Build
```
 
## Entstehung
 
Eigenes Projekt aus meiner Weiterbildung Frontend-Entwicklung (2026), entstanden aus einem echten Bedarf bei unserer Vereinsversammlung. Den Code habe ich selbst geschrieben. KI habe ich für Fragen, einzelne Styling-Anpassungen, den GitHub-Actions-Workflow, Code-Reviews und die Planung der nächsten Schritte genutzt. Geplante Schritte stehen in [TODO.md](TODO.md).
 