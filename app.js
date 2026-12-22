(function () {
  var liste = [];
  var formular = document.getElementById('formular');
  var eingabe = document.getElementById('eingabe');
  var ul = document.getElementById('liste');
  var leer = document.getElementById('leer');

  function anzeigen() {
    ul.textContent = '';
    liste.forEach(function (a) {
      var li = document.createElement('li');
      li.textContent = a.name;
      ul.appendChild(li);
    });
    leer.hidden = liste.length > 0;
  }

  formular.addEventListener('submit', function (e) {
    e.preventDefault();
    liste = Liste.artikelHinzufuegen(liste, eingabe.value);
    eingabe.value = '';
    eingabe.focus();
    anzeigen();
  });

  anzeigen();
})();
