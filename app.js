(function () {
  var SCHLUESSEL = 'einkaufsliste';
  var liste = [];
  var formular = document.getElementById('formular');
  var eingabe = document.getElementById('eingabe');
  var ul = document.getElementById('liste');
  var leer = document.getElementById('leer');

  function laden() {
    try {
      return Liste.textZuListe(window.localStorage.getItem(SCHLUESSEL));
    } catch (e) {
      return [];
    }
  }

  function speichern() {
    try {
      window.localStorage.setItem(SCHLUESSEL, Liste.listeZuText(liste));
    } catch (e) {
      // Speicher nicht verfügbar: Seite funktioniert weiter, nur ohne Speichern.
    }
  }

  function aendern(neueListe) {
    liste = neueListe;
    speichern();
    anzeigen();
  }

  function anzeigen() {
    ul.textContent = '';
    liste.forEach(function (a) {
      var li = document.createElement('li');
      if (a.erledigt) li.className = 'erledigt';

      var label = document.createElement('label');
      var box = document.createElement('input');
      box.type = 'checkbox';
      box.checked = a.erledigt;
      box.addEventListener('change', function () {
        aendern(Liste.artikelAbhaken(liste, a.id));
      });
      var text = document.createElement('span');
      text.textContent = a.name;
      label.appendChild(box);
      label.appendChild(text);

      var knopf = document.createElement('button');
      knopf.type = 'button';
      knopf.className = 'loeschen';
      knopf.textContent = 'Löschen';
      knopf.setAttribute('aria-label', a.name + ' löschen');
      knopf.addEventListener('click', function () {
        aendern(Liste.artikelLoeschen(liste, a.id));
      });

      li.appendChild(label);
      li.appendChild(knopf);
      ul.appendChild(li);
    });
    leer.hidden = liste.length > 0;
  }

  formular.addEventListener('submit', function (e) {
    e.preventDefault();
    var neu = Liste.artikelHinzufuegen(liste, eingabe.value);
    eingabe.value = '';
    eingabe.focus();
    aendern(neu);
  });

  liste = laden();
  anzeigen();
})();
