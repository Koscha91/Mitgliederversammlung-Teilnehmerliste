# TODO

## Storage (`participantStorage.ts`)
- [x] `clearParticipants()` ergänzen, `main.ts` nutzt kein `localStorage` mehr direkt
- [ ] Rückgabetyp `: void` bei `clearParticipants` ergänzen
- [ ] Typ `KeyValueStorage = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>` anlegen
- [ ] Speicher als Parameter an `load`/`save`/`clearParticipants` übergeben, `main.ts` übergibt `localStorage`
- [ ] Tests schreiben (`createFakeStorage()` mit `Map`; Achtung: `getItem` muss `null` liefern, nicht `undefined`)
- [ ] `loadParticipants` absichern: `try/catch` um `JSON.parse`
- [ ] Type Guard `isParticipant` schreiben und beim Laden ungültige Einträge aussortieren

## main.ts aufräumen
- [ ] `getElementById(...) as …` absichern (Hilfsfunktion, die bei fehlendem Element einen klaren Fehler wirft)
- [ ] auskommentierten Testcode (Zeile 15–18, 45–49) und `console.table` entfernen
- [ ] JSDoc bei `handleVoteRadiosByMember` korrigieren (`@returns null` → weg)

## participant.ts
- [ ] `participantFromFormData`: fehlendes Feld ergibt `"null"` → mit `??` beheben (erst Test, dann Fix)
- [ ] Tests für `isDuplicate`: `false`-Fälle („Andere Personen“) in einzelne Tests aufteilen, ggf. `makeParticipant`-Factory nutzen
- [ ] Tippfehler im Testnamen „Teilnehmers“

## Nächste Ausbaustufen
- [ ] Observer Pattern: Store, bei dem sich Tabelle, Statistik und Storage anmelden
- [ ] klickbare Spaltenköpfe zum Sortieren
- [ ] JSON-Export/-Import als Backup
- [ ] optional: `vite-plugin-checker` für Typfehler im Browser
