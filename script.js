document.getElementById('formular').addEventListener('submit', function (e) {
  e.preventDefault();
  var telefon = document.getElementById('f-telefon').value.trim();
  var eroare = document.getElementById('f-eroare');
  if (telefon.replace(/\D/g, '').length < 9) {
    eroare.hidden = false;
    document.getElementById('f-telefon').focus();
    return;
  }
  eroare.hidden = true;
  var nume = document.getElementById('f-nume').value.trim();
  var serviciu = document.getElementById('f-serviciu').value;
  var detalii = document.getElementById('f-detalii').value.trim();
  var linii = ['Bună ziua! Am nevoie de: ' + serviciu + '.'];
  if (nume) linii.push('Nume: ' + nume);
  linii.push('Telefon: ' + telefon);
  if (detalii) linii.push('Detalii: ' + detalii);
  linii.push('Vă trimit și poze aici.');
  var url = 'https://wa.me/40740290433?text=' + encodeURIComponent(linii.join('\n'));
  window.open(url, '_blank', 'noopener');
});
