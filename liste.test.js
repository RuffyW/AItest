const test = require('node:test');
const assert = require('node:assert');
const { artikelHinzufuegen } = require('./liste.js');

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
