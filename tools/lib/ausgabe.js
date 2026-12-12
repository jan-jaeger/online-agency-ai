// Gemeinsame Ausgabe der Prüfwerkzeuge: Ergebnis im Terminal und als Textdatei in qa/pruefungen/
// (qa/ wird nicht committet).
const fs = require('fs');
const path = require('path');

module.exports = function ausgabe(name) {
  const ordner = path.join(__dirname, '..', '..', 'qa', 'pruefungen');
  const d = new Date();
  const z = (n) => String(n).padStart(2, '0');
  const stempel = `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}_${z(d.getHours())}${z(d.getMinutes())}${z(d.getSeconds())}`;
  const datei = path.join(ordner, `${name}-${stempel}.txt`);
  const zeilen = [];
  return {
    log: (...teile) => { const s = teile.join(' '); console.log(s); zeilen.push(s); },
    ende: () => {
      fs.mkdirSync(ordner, { recursive: true });
      fs.writeFileSync(datei, zeilen.join('\n') + '\n');
      console.log('Bericht gespeichert: qa/pruefungen/' + path.basename(datei));
    },
  };
};
