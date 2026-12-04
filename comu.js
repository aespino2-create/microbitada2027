// Dades i eines compartides de la micro:bitada 2027
const AULES = {
  ametller: { nom: 'Aula de l’Ametller', curt: 'Ametller', color: 'GROC', hex: '#f5c94a', img: 'escut-ametller.jpg', codi: '1111',
    mestre: { nom: 'MESTRA DE L’AMETLLER', img: 'mestre-ametller.jpg', alt: 'La Mestra de l’Ametller, amb levita groga brodada amb flors d’ametller i una vareta florida que brilla',
      text: 'Hola, aprenents de l’Aula de l’Ametller! L’ametller és el primer arbre que floreix, i vosaltres sereu els primers a provar idees noves. Digueu-me quants sou i quin nom de mag fareu servir.' } },
  vinya: { nom: 'Aula de la Vinya', curt: 'Vinya', color: 'TARONJA', hex: '#ff8c3a', img: 'escut-vinya.jpg', codi: '1111',
    mestre: { nom: 'MESTRE DE LA VINYA', img: 'mestre-vinya.jpg', alt: 'El Mestre de la Vinya, amb levita taronja brodada amb pàmpols i un bastó de cep amb un raïm daurat que brilla',
      text: 'Benvinguts a l’Aula de la Vinya! Com el bon vi, la màgia es fa pas a pas i amb paciència. Comencem pel principi: quants sou i quins noms de mag fareu servir?' } },
  olivera: { nom: 'Aula de l’Olivera', curt: 'Olivera', color: 'VERD', hex: '#a6d160', img: 'escut-olivera.jpg', codi: '1111',
    mestre: { nom: 'MESTRA DE L’OLIVERA', img: 'mestra-olivera.jpg', alt: 'La Mestra de l’Olivera, amb abric verd brodat amb branques d’olivera i un bastó de fusta d’olivera',
      text: 'Benvinguts a l’Aula de l’Olivera! Abans de començar, digueu-me quants sou i quin nom de mag fareu servir.' } },
  garrofer: { nom: 'Aula del Garrofer', curt: 'Garrofer', color: 'TERRA', hex: '#c99366', img: 'escut-garrofer.jpg', codi: '1111',
    mestre: { nom: 'MESTRE DEL GARROFER', img: 'mestre-garrofer.jpg', alt: 'El Mestre del Garrofer, amb jaqueta marró brodada, davantal de cuir ple d’eines i una balança amb una llavor de garrofa que brilla',
      text: 'Aula del Garrofer, a punt! Aquí ho mesurem tot amb precisió, i comencem per vosaltres: digueu-me quants sou i el nom de mag de cadascú.' } },
  figuera: { nom: 'Aula de la Figuera', curt: 'Figuera', color: 'LILA', hex: '#b98cff', img: 'escut-figuera.jpg', codi: '1111',
    mestre: { nom: 'MESTRA DE LA FIGUERA', img: 'mestre-figuera.jpg', alt: 'La Mestra de la Figuera, amb abric lila amb caputxa i un cofre de fusta del qual surten lletres xifrades que brillen',
      text: 'Benvinguts a l’Aula de la Figuera... Aquí els secrets s’amaguen on menys us ho espereu. Però primer, digueu-me quants sou i amb quin nom de mag us hauré de cridar.' } }
};
const ORDRE = ['ametller', 'vinya', 'olivera', 'garrofer', 'figuera'];

// Els 8 encanteris i el repte on s'aconsegueix cadascun
const ENC = [
  { nom: 'Incendio', curt: 'Incendio', img: 'encis-incendio.svg', col: '#ea580c', repte: 2 },
  { nom: 'Glacius', curt: 'Glacius', img: 'encis-glacius.svg', col: '#0284c7', repte: 1 },
  { nom: 'Flipendo', curt: 'Flipendo', img: 'encis-flipendo.svg', col: '#0d9488', repte: 3 },
  { nom: 'Incarcerous', curt: 'Incarcerous', img: 'encis-incarcerous.svg', col: '#b45309', repte: 4 },
  { nom: 'Diffindo', curt: 'Diffindo', img: 'encis-diffindo.svg', col: '#e11d48', repte: 3 },
  { nom: 'Bombarda', curt: 'Bombarda', img: 'encis-bombarda.svg', col: '#d97706', repte: 2 },
  { nom: 'Petrificus Totalus', curt: 'Petrificus', img: 'encis-petrificus.svg', col: '#4f46e5', repte: 1 },
  { nom: 'Expelliarmus', curt: 'Expelliarmus', img: 'encis-expelliarmus.svg', col: '#9333ea', repte: 4 }
];
const CODI_PROVA = 'ENCANTERIS ENCANTERIS'; // contrasenya de proves: treure-la quan s'acabin les proves

function aulaActual() {
  const p = new URLSearchParams(location.search).get('aula');
  let id = p && AULES[p] ? p : null;
  if (!id) { try { id = sessionStorage.getItem('mb-aula'); } catch (e) {} }
  return AULES[id] ? id : 'olivera';
}
function desaAula(id) { try { sessionStorage.setItem('mb-aula', id); } catch (e) {} }
function desaGrup(noms) { try { sessionStorage.setItem('mb-grup', JSON.stringify(noms)); } catch (e) {} }
function llegeixGrup() { try { return JSON.parse(sessionStorage.getItem('mb-grup') || '[]'); } catch (e) { return []; } }
function encanterisAconseguits() { try { const v = JSON.parse(localStorage.getItem('mb-encanteris-v2') || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
function afegeixEncanteris(ids) { const g = encanterisAconseguits(); ids.forEach((i) => { if (g.indexOf(i) < 0) g.push(i); }); try { localStorage.setItem('mb-encanteris-v2', JSON.stringify(g)); } catch (e) {} }
function esborraEncanteris() { try { localStorage.removeItem('mb-encanteris-v2'); } catch (e) {} }
function marcaUltim(f, n) { try { sessionStorage.setItem('mb-ultim', JSON.stringify({ f: f, n: n })); } catch (e) {} }
function llegeixUltim() { try { const u = JSON.parse(sessionStorage.getItem('mb-ultim') || 'null'); if (u && u.f) return u; } catch (e) {} return { f: 'repte1.html', n: 'El passadís' }; }
function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z]+/g, ' ').trim().split(' ').filter((w) => w && w !== 'I' && w !== 'Y' && w !== 'AND').join(' '); }
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function llista(noms) { return noms.length <= 1 ? noms.join('') : noms.slice(0, -1).join(', ') + ' i ' + noms[noms.length - 1]; }

// Capçalera comuna de les sales: tornar, llibre d'encanteris i escut de l'aula
function capcalera(el, back, backTxt) {
  const A = AULES[aulaActual()];
  el.innerHTML = '<div class="top-l"><a class="back" href="' + back + '"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>' + esc(backTxt) + '</a>' +
    '<a class="book" href="llibre.html"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>Llibre d’encanteris</a></div>' +
    '<div class="badge" style="border-color:' + A.hex + '"><img src="' + A.img + '" alt=""><span style="color:' + A.hex + '">' + esc(A.nom) + '</span></div>';
}

// Connexió amb la micro:bit per USB (Web Serial). Cada línia rebuda va a onLine.
async function mbConnecta(onLine, onStatus, interactiu) {
  if (!('serial' in navigator)) throw { name: 'NoSuport' };
  let port = null;
  if (interactiu) port = await navigator.serial.requestPort({ filters: [{ usbVendorId: 0x0d28 }] });
  else { const ps = await navigator.serial.getPorts(); port = ps[0]; if (!port) return false; }
  await port.open({ baudRate: 115200 });
  onStatus(true);
  (async () => {
    const dec = new TextDecoderStream();
    port.readable.pipeTo(dec.writable).catch(() => {});
    const reader = dec.readable.getReader();
    let buf = '';
    try {
      while (true) {
        const r = await reader.read();
        if (r.done) break;
        buf += r.value;
        let i;
        while ((i = buf.indexOf('\n')) >= 0) { const l = buf.slice(0, i).trim(); buf = buf.slice(i + 1); if (l) onLine(l); }
      }
    } catch (e) {}
    onStatus(false);
  })();
  return true;
}
function mbMissatgeError(e) {
  const n = e && e.name;
  if (n === 'NoSuport') return 'Aquest navegador no pot connectar-se a la micro:bit. Fes servir Chrome o Edge en un ordinador o Chromebook.';
  if (n === 'NotFoundError') return 'No s’ha triat cap micro:bit.';
  if (n === 'NetworkError' || n === 'InvalidStateError') return 'La micro:bit està ocupada. Tanca MakeCode i les altres pestanyes de la web i torna-ho a provar.';
  return 'No s’ha pogut connectar la micro:bit. Desendolla-la, torna-la a endollar i prova-ho de nou.';
}
