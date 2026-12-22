const test = require('node:test');
const assert = require('node:assert');
const { artikelHinzufuegen, artikelAbhaken, artikelLoeschen, listeZuText, textZuListe } = require('./liste.js');

test('gültiger Artikel wird hinzugefügt', () => {
  const l = artikelHinzufuegen([], 'Milch');
  assert.strictEqual(l.length, 1);
  assert.strictEqual(l[0].name, 'Milch');
});
test('Leerzeichen am Rand werden entfernt', () => {
  assert.strictEqual(artikelHinzufuegen([], '  Brot  ')[0].name, 'Brot');
});
test('leere Eingabe wird abgelehnt', () => {
  assert.deepStrictEqual(artikelHinzufuegen([], ''), []);
});
test('nur Leerzeichen werden abgelehnt', () => {
  assert.deepStrictEqual(artikelHinzufuegen([], '   '), []);
});
test('mehrere Artikel nacheinander mit eindeutigen IDs', () => {
  let l = [];
  l = artikelHinzufuegen(l, 'Milch');
  l = artikelHinzufuegen(l, 'Brot');
  l = artikelHinzufuegen(l, 'Eier');
  assert.deepStrictEqual(l.map(a => a.name), ['Milch', 'Brot', 'Eier']);
  assert.strictEqual(new Set(l.map(a => a.id)).size, 3);
});
test('Original bleibt unverändert', () => {
  const original = [{ id: 1, name: 'Milch', erledigt: false }];
  const neu = artikelHinzufuegen(original, 'Brot');
  assert.strictEqual(original.length, 1);
  assert.notStrictEqual(neu, original);
  const ungueltig = artikelHinzufuegen(original, ' ');
  assert.notStrictEqual(ungueltig, original);
});

const basis = [{ id: 1, name: 'Milch', erledigt: false }, { id: 2, name: 'Brot', erledigt: false }];
test('Abhaken und Zurücknehmen', () => {
  const a = artikelAbhaken(basis, 1);
  assert.strictEqual(a[0].erledigt, true);
  assert.strictEqual(a[1].erledigt, false);
  assert.strictEqual(artikelAbhaken(a, 1)[0].erledigt, false);
  assert.strictEqual(basis[0].erledigt, false);
});
test('Abhaken mit unbekannter ID ändert nichts', () => {
  assert.deepStrictEqual(artikelAbhaken(basis, 99), basis);
});
test('Löschen entfernt nur den Artikel, Original bleibt', () => {
  const l = artikelLoeschen(basis, 1);
  assert.deepStrictEqual(l.map(a => a.id), [2]);
  assert.strictEqual(basis.length, 2);
});
test('Löschen unbekannter ID ändert nichts', () => {
  assert.deepStrictEqual(artikelLoeschen(basis, 99), basis);
});
test('Speichern und Laden (Hin- und Rückweg)', () => {
  const l = artikelAbhaken(basis, 2);
  assert.deepStrictEqual(textZuListe(listeZuText(l)), l);
});
test('ungültiger Text ergibt leere Liste', () => {
  assert.deepStrictEqual(textZuListe('{kaputt'), []);
  assert.deepStrictEqual(textZuListe('{"a":1}'), []);
  assert.deepStrictEqual(textZuListe('[1,2]'), []);
  assert.deepStrictEqual(textZuListe('[{"id":1}]'), []);
});
test('leere oder fehlende Daten ergeben leere Liste', () => {
  assert.deepStrictEqual(textZuListe(''), []);
  assert.deepStrictEqual(textZuListe(null), []);
  assert.deepStrictEqual(textZuListe(undefined), []);
  assert.strictEqual(listeZuText(undefined), '[]');
});
