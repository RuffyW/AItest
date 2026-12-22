// Reine Logik der Einkaufsliste (ohne Browser-Zugriff).
(function (root) {
  function artikelHinzufuegen(liste, text) {
    var name = typeof text === 'string' ? text.trim() : '';
    if (name === '') return liste.slice();
    var maxId = liste.reduce(function (m, a) { return a.id > m ? a.id : m; }, 0);
    return liste.concat([{ id: maxId + 1, name: name, erledigt: false }]);
  }
  var api = { artikelHinzufuegen: artikelHinzufuegen };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Liste = api;
})(typeof self !== 'undefined' ? self : this);
