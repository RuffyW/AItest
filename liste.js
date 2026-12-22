// Reine Logik der Einkaufsliste (ohne Browser-Zugriff).
(function (root) {
  function artikelHinzufuegen(liste, text) {
    var name = typeof text === 'string' ? text.trim() : '';
    if (name === '') return liste.slice();
    var maxId = liste.reduce(function (m, a) { return a.id > m ? a.id : m; }, 0);
    return liste.concat([{ id: maxId + 1, name: name, erledigt: false }]);
  }
  function artikelAbhaken(liste, id) {
    return liste.map(function (a) {
      return a.id === id ? { id: a.id, name: a.name, erledigt: !a.erledigt } : a;
    });
  }
  function artikelLoeschen(liste, id) {
    return liste.filter(function (a) { return a.id !== id; });
  }
  function listeZuText(liste) {
    return JSON.stringify(Array.isArray(liste) ? liste : []);
  }
  function textZuListe(text) {
    if (typeof text !== 'string' || text === '') return [];
    var daten;
    try { daten = JSON.parse(text); } catch (e) { return []; }
    if (!Array.isArray(daten)) return [];
    var ids = {};
    var ergebnis = [];
    for (var i = 0; i < daten.length; i++) {
      var a = daten[i];
      if (!a || typeof a !== 'object' || typeof a.name !== 'string' || a.name.trim() === '' ||
          typeof a.id !== 'number' || !isFinite(a.id) || ids[a.id]) return [];
      ids[a.id] = true;
      ergebnis.push({ id: a.id, name: a.name, erledigt: a.erledigt === true });
    }
    return ergebnis;
  }
  var api = {
    artikelHinzufuegen: artikelHinzufuegen,
    artikelAbhaken: artikelAbhaken,
    artikelLoeschen: artikelLoeschen,
    listeZuText: listeZuText,
    textZuListe: textZuListe
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Liste = api;
})(typeof self !== 'undefined' ? self : this);
