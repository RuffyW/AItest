# Einkaufsliste

Einfache Einkaufsliste als Webseite für das Handy (HTML, CSS, JavaScript, keine Abhängigkeiten).

## Öffnen
`index.html` im Browser öffnen (Doppelklick oder auf das Handy kopieren). Kein Server nötig.

## Funktionen
- Artikel hinzufügen und anzeigen.
- Artikel per Kontrollkästchen abhaken (durchgestrichen) und wieder zurücknehmen.
- Artikel mit dem Knopf „Löschen“ entfernen.
- Die Liste samt Abhak-Zustand wird nach jeder Änderung im `localStorage` des Browsers gespeichert und beim Start geladen. Sind die gespeicherten Daten beschädigt oder fehlen sie, startet die Liste leer; ein nicht erreichbarer Speicher verursacht keinen Fehler.

## Logik (`liste.js`)
`artikelHinzufuegen`, `artikelAbhaken(liste, id)`, `artikelLoeschen(liste, id)`, `listeZuText(liste)`, `textZuListe(text)`. Alle Funktionen liefern neue Listen und verändern das Original nicht.

## Tests
Im Projektordner: `node --test`
