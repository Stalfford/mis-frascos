// Pedime ideas: entiende un pedido escrito o hablado ("3 ensaladas con garbanzos y palta, sin cebolla")
// y busca solo entre las recetas cargadas. No usa internet ni inteligencia artificial.
const CARNES = ['pollo','atun','salmon'], LACTEOS = ['feta','fresco','mozza','boco','parm','yog','pesto'];
// [qué palabras se dicen, cómo se muestra, ingredientes]. Sin tildes; primero las frases más largas.
const VOCAB = [
  ['cebollas? de verdeo|verdeo','cebolla de verdeo',['verd']],['tomates? secos?','tomates secos',['tsec']],['porotos?|frijol(?:es)?|alubias?','porotos negros',['poro']],
  ['semillas? de sesamo|sesamo','sésamo',['sesamo','aces']],['semillas? de zapallo','semillas de zapallo',['semz']],['semillas? de girasol|girasol','semillas de girasol',['semg']],['semillas?','semillas',['sesamo','semz','semg','sem']],
  ['queso fresco','queso fresco',['fresco']],['queso feta|feta','queso feta',['feta']],['mu[zs]+arel+as?|mozzarel+as?|bocconcinis?','mozzarella',['mozza','boco']],['queso parmesano|parmesano|queso rallado','parmesano',['parm']],['quesos?','queso',['feta','fresco','mozza','boco','parm']],
  ['lechuga romana|lechugas?','lechuga',['lech','roma','lecruc']],['rucula','rúcula',['ruc','rucesp','lecruc']],['espinacas?','espinaca',['espi','rucesp','kale']],['kale','kale',['kale']],['hojas? verdes?|hojas','hojas verdes',VERDE],
  ['garbanz[oa]s?','garbanzos',['garb']],['lentejas?','lentejas',['lent']],['chocl[oa]s?|maiz','choclo',['choc']],['arvejas?|edamames?','arvejas',['arv','edam']],['palmitos?','palmitos',['palm']],
  ['quinoas?|quinuas?|kinoas?','quinoa',['qui']],['arroz(?: integral)?','arroz',['arr']],['cous ?cous|cus ?cus','cous cous',['cous']],['pastas?|fideos?','pasta',['pas']],['aceitunas?','aceitunas',['acei']],['croutons?|crutones?','croutons',['crou']],
  ['atun','atún',['atun']],['pollos?|pechugas?','pollo',['pollo']],['salmon','salmón',['salmon']],['pescados?','pescado',['atun','salmon']],['huevos?(?: duros?)?','huevo',['huevo']],['tofu','tofu',['tofu']],
  ['legumbres?','legumbres',['garb','lent','poro','arv','edam']],['pepinos?','pepino',['pep']],['tomates?(?: cherrys?| cherries)?|tomatitos?|cherrys?','tomate',['cher']],['cebollas?(?: moradas?)?','cebolla',['ceb','verd']],
  ['zanahorias?','zanahoria',['zan']],['repollos?(?: morados?)?','repollo',['rep']],['paltas?|aguacates?','palta',['pal']],['morron(?:es)?|pimientos?|ajies|aji','morrón',['mor']],['remolachas?','remolacha',['rem']],['brocolis?','brócoli',['bro']],
  ['batatas?|boniatos?','batata',['bat']],['calabazas?|zapallos?','calabaza',['cal']],['papas?|patatas?','papa',['papa']],['mangos?','mango',['mango']],['manzanas?','manzana',['manz']],['albahaca','albahaca',['alba']],['menta','menta',['menta']],
  ['pesto','pesto',['pesto']],['mostaza','mostaza',['mos']],['miel','miel',['miel']],['salsa de soja|soja|soya','salsa de soja',['soja']],['tahini','tahini',['tah']],['curry','curry',['curry']],['yogur(?:t|es)?','yogur',['yog']],['ajo','ajo',['ajo']],['limon(?:es)?','limón',['lim']],['comino','comino',['comino']],
].map(([re, n, k]) => ({re:new RegExp(`\\b(?:${re})\\b`,'g'), n, k}));
const NUMS = {un:1,una:1,uno:1,dos:2,tres:3,cuatro:4,cinco:5,seis:6,siete:7}, COSA = '(?:ensaladas?|ideas?|recetas?|frascos?|opcion(?:es)?|comidas?|platos?|dias?|almuerzos?|cenas?|viandas?)';
const NADA = new Set('a al algo alguna algunas alguno algunos almuerzo almuerzos ahora buen bueno buena busca buscame buscar busco cada cena cenas chau clau comer comida comidas como con cosa cosas cualquier da dale dame de decime del dia dias e el ella en ensalada ensaladas es esa esas ese eso esta estas este esto facil faciles favor frasco frascos gracias gustaria haceme hacer hola hoy idea ideas ingrediente ingredientes la las le les lleva lleve lleven lo los manana mas me mi mostrame mucha mucho muy necesito nos o opcion opciones para pasame plato platos podes poder por preparar proxima puede puedes que quiero quiera quisiera rapida rapidas rapido receta recetas rica ricas rico saca sacame se sea sean semana ser si sobre sugerime sumale tambien te tenga tengan tengo tenes todo todos tipo traeme un una unas uno unos usa use usen usar vianda viandas viernes lunes martes miercoles jueves sabado domingo y ya yo heladera casa otra otras otro otros favorita favoritas duro duros fresca fresco frescas natural rallada rallado cocido cocidos negro negros verde verdes morado morada'.split(' '));
// Devuelve {n, si, no, sinDato, vege, vega, rapida, alguno}.
function entender(txt) {
  let t = ' '+sinAc(txt).replace(/[^a-z0-9ñ,.;\s]/g,' ').replace(/mas o menos/g,' ')+' '; const o = {n:3, si:[], no:[], sinDato:[], vege:false, vega:false, rapida:/\b(rapid\w+|apur\w+|poco tiempo)\b/.test(t), alguno:false};
  const q = new RegExp(`\\b(\\d+|${Object.keys(NUMS).join('|')})\\s+(?:\\w+\\s+)?${COSA}\\b`).exec(t) || /\b([2-7]|dos|tres|cuatro|cinco|seis|siete)\b(?!\s+ingrediente)/.exec(t); if (q) o.n = Math.min(7, Math.max(1, NUMS[q[1]] || +q[1] || 3));
  if (/\bvegan\w*/.test(t)) o.vega = true; if (/\b(vegetarian\w*|sin carnes?)\b/.test(t)) o.vege = true; t = t.replace(/\b(sin carnes?|vegan\w*|vegetarian\w*|rapid\w+|apur\w+|poco tiempo)\b/g, m => ' '.repeat(m.length));
  const hall = []; VOCAB.forEach((v, i) => { t = t.replace(v.re, (m, p) => { hall.push({p:typeof p === 'number' ? p : 0, i}); return '#'.repeat(m.length); }); });
  // Se recorre en orden: "sin", "no", "menos" y similares excluyen hasta que aparece "con" o "pero".
  const pal = [...t.matchAll(/#+|[a-zñ]+|[,.;]/g)]; let niega = false, ant = '';
  for (const {0:w, index:p} of pal) {
    if (w[0] === '#') { const h = hall.filter(h => h.p >= p && h.p < p+w.length); for (const x of h) { const v = VOCAB[x.i], l = niega ? o.no : o.si; if (!l.includes(v)) l.push(v); } if (ant === 'o' && !niega && o.si.length > 1) o.alguno = true; }
    else if (/^(sin|no|menos|excepto|salvo|ni)$/.test(w)) niega = true; else if (/^(con|pero)$/.test(w) || /^[.;]$/.test(w)) niega = false;
    else if (w.length > 2 && !NADA.has(w) && !NUMS[w] && /^(con|sin|y|o|ni|de|,)$/.test(ant)) o.sinDato.push(w);
    if (w.length > 1 || /[yoe,]/.test(w)) ant = w;
  }
  o.si = o.si.filter(v => !o.no.includes(v)); return o;
}
const claves = r => new Set([...items(r), ...r.ade].map(x => x[0])), firma = r => [...new Set(items(r).map(i => i[0]))].sort().join();
// Elige recetas: primero las que tienen todo lo pedido, variadas entre sí y sin repetir las ya mostradas.
function proponer(o, vistas = []) {
  const fuera = new Set([...o.no.flatMap(v => v.k), ...(o.vege || o.vega ? CARNES : []), ...(o.vega ? [...LACTEOS,'huevo','miel'] : [])]);
  const todas = REC.map(r => { const k = claves(r); return {r, k, si:o.si.filter(v => v.k.some(x => k.has(x))), no:[...fuera].some(x => k.has(x))}; }).filter(x => !x.no && (!o.si.length || x.si.length));
  const llena = x => o.alguno || x.si.length === o.si.length, azar = new Map(todas.map(x => [x, Math.random()])), el = [], fs = new Set();
  const pozo = a => { a = a.slice(); while (a.length && el.length < o.n) { const pts = x => x.si.length*6*(o.alguno ? 0 : 1) - (o.rapida ? x.r.min*.4 : 0) + (S.favs.includes(x.r.id) ? 1 : 0) + azar.get(x)*3 - el.filter(y => y.r.grupo === x.r.grupo).length*1.2 - (o.alguno ? el.filter(y => y.si[0] === x.si[0]).length*3 : 0);
    a.sort((x, y) => pts(y)-pts(x)); const x = a.shift(); if (!fs.has(firma(x.r))) { fs.add(firma(x.r)); el.push(x); } } };
  const llenas = todas.filter(llena); pozo(llenas.filter(x => !vistas.includes(x.r.id))); pozo(llenas.filter(x => vistas.includes(x.r.id)));
  const parte = todas.filter(x => !llena(x)); pozo(parte.filter(x => !vistas.includes(x.r.id))); pozo(parte);
  return {ids:el.map(x => x.r.id), hay:new Set(llenas.map(x => firma(x.r))).size};
}
const unir = (a, c = 'y') => a.length > 1 ? a.slice(0,-1).join(', ')+` ${c} `+a.at(-1) : a[0] || '';
const dicho = o => [o.si.length ? 'con '+unir(o.si.map(v => v.n), o.alguno ? 'o' : 'y') : '', o.no.length ? 'sin '+unir(o.no.map(v => v.n),'ni') : '', o.vega ? 'veganas' : o.vege ? 'vegetarianas' : '', o.rapida ? 'rápidas' : ''].filter(Boolean).join(', ');
const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/></svg>';
const cajaPedir = () => `<form id="fp" class="pedir"><div class="fila"><input class="inp" id="pedido" aria-label="Qué querés comer" placeholder="3 ensaladas con garbanzos" autocomplete="off" enterkeyhint="search" maxlength="160" value="${esc(U.ped || '')}"><button type="button" class="ico mic" data-a="hablar" aria-label="Pedirlo hablando" aria-pressed="false">${MIC}</button></div><button class="btn w">Buscar ideas</button><p class="sub" id="micTxt" role="status" hidden></p></form>`;
const EJ = ['3 ensaladas con garbanzos','Pollo y palta','Algo con atún, sin cebolla','4 ideas vegetarianas'];
V.ideas = () => { let h = ''; if (U.ped) { const o = entender(U.ped), rs = (U.ids || []).map(i => porId[i]).filter(Boolean), todo = r => { const k = claves(r); return o.si.filter(v => !v.k.some(x => k.has(x))).map(v => v.n); };
    const sd = o.sinDato.length ? `<p class="sub">${o.sinDato.length === 1 ? `No reconocí “${esc(o.sinDato[0])}”` : `No reconocí ${unir(o.sinDato.map(x => `“${esc(x)}”`))}`} entre los ingredientes de las recetas.</p>` : '', d = dicho(o);
    h = !d && o.sinDato.length ? `<section class="caja"><h2>No tengo recetas con eso</h2>${sd}<p class="sub">Probá con otro ingrediente, como garbanzos, pollo, atún o palta.</p></section>`
      : !rs.length ? `<section class="caja"><h2>No encontré ninguna ${esc(d)}</h2><p class="sub">Probá sacando algo de lo que pediste.</p>${sd}</section>`
      : `<div><h2>${rs.length} ${rs.length === 1 ? 'idea' : 'ideas'}${d ? ' '+d : ' para la semana'}</h2>${rs.length < o.n ? `<p class="sub">Pediste ${o.n}, pero no hay más que sean distintas.</p>` : ''}${o.si.length > 1 && !o.alguno && rs.every(r => todo(r).length) ? '<p class="sub">Ninguna lleva todo junto. Estas llevan una parte.</p>' : ''}${sd}</div><div class="grid">${rs.map(r => { const f = o.alguno ? [] : todo(r); return tarjeta(r,'abrir', f.length ? 'No lleva '+unir(f,'ni') : ''); }).join('')}</div>
      <div class="btns todo"><button class="btn" data-a="agIdeas">${rs.length === 1 ? 'Agendarla' : `Agendar las ${rs.length}`}</button><button class="btn b2" data-a="otras">Dame otras</button></div><p class="sub">Al agendarlas, los ingredientes pasan solos a la lista de compras.</p>`; }
  return `<div class="fila"><button class="lk" data-a="volver">‹ Volver</button></div><h1>Pedime ideas</h1>${cajaPedir()}${h || '<p class="sub">Escribí o decí uno o dos ingredientes y cuántas ensaladas querés. Busco entre las recetas de la app.</p>'}${U.ped ? '' : `<div class="chips env">${EJ.map(e => `<button class="chip" data-a="ej">${e}</button>`).join('')}</div>`}`; };
function pedir(t) { t = t.trim(); callar(); if (!t) { $('#pedido')?.focus(); return aviso('Escribí qué ingrediente querés usar.'); } U.ped = t; const p = proponer(entender(t)); U.ids = p.ids; U.vis = p.ids; ui(); location.hash === '#ideas' ? ver() : location.hash = '#ideas'; }
// ---------- hablar ----------
const Reco = window.SpeechRecognition || window.webkitSpeechRecognition; let rec = null, recT;
const micDice = (t, on) => { const p = $('#micTxt'), b = $('.mic'); if (p) { p.textContent = t; p.hidden = !t; } if (b) { b.classList.toggle('on', !!on); b.setAttribute('aria-pressed', !!on); b.setAttribute('aria-label', on ? 'Dejar de escuchar' : 'Pedirlo hablando'); } };
function callar() { clearTimeout(recT); const r = rec; rec = null; if (r) { r.onend = r.onerror = r.onresult = null; try { r.abort(); } catch {} micDice(''); } }
const TECLADO = 'Acá no puedo usar el micrófono directo. Tocá el campo y usá el micrófono del teclado: funciona igual.';
function hablar() { if (rec) { try { rec.stop(); } catch { callar(); } return; } if (!Reco) { $('#pedido').focus(); return micDice(TECLADO); } VOZ.para(); let txt = '', mal = '';
  const r = rec = new Reco(); r.lang = 'es-AR'; r.interimResults = true; r.maxAlternatives = 1;
  r.onresult = e => { txt = [...e.results].map(x => x[0].transcript).join(' '); const i = $('#pedido'); if (i) i.value = txt; }; r.onerror = e => { mal = e.error; };
  r.onend = () => { if (rec !== r) return; rec = null; clearTimeout(recT); micDice(''); if (txt.trim()) return pedir(txt); micDice(mal === 'not-allowed' ? 'El micrófono está sin permiso. Habilitalo en los ajustes del navegador, o usá el micrófono del teclado.' : mal === 'network' ? 'Sin conexión no puedo escuchar. Escribilo y lo busco igual.' : !mal || mal === 'no-speech' || mal === 'aborted' ? 'No te escuché. Tocá el micrófono y probá de nuevo.' : TECLADO); };
  try { r.start(); micDice('Te escucho. Decí, por ejemplo: tres ensaladas con garbanzos.', true); recT = setTimeout(() => { if (rec !== r) return; try { r.stop(); } catch {} setTimeout(() => { if (rec === r) { callar(); txt.trim() ? pedir(txt) : micDice(TECLADO); } }, 1500); }, 12000); } catch { rec = null; micDice(TECLADO); } }
Object.assign(A, { hablar, ej(d, b) { pedir(b.textContent); }, pedirQ() { pedir(U.q); },
  otras() { const o = entender(U.ped), p = proponer(o, U.vis || []); const nuevas = p.ids.filter(i => !(U.vis || []).includes(i)); if (p.ids.every(i => (U.ids || []).includes(i))) return aviso('No hay más recetas con eso.'); if (!nuevas.length) { U.vis = p.ids; aviso('Ya te mostré todas. Empiezo de nuevo.'); } else U.vis = [...(U.vis || []), ...nuevas]; U.ids = p.ids; ver(1); },
  agIdeas() { const ids = U.ids || [], h = hoy(), desde = new Date().getHours() < 14 ? h : mas(h,1), libres = l => [0,1,2,3,4,5,6].map(i => mas(l,i)).filter(d => d >= desde && !S.plan[d]?.length); let l = lunes(h), ds = libres(l); for (let i = 0; i < 8 && ds.length < ids.length; i++) { l = mas(l,7); ds = libres(l); } if (ds.length < ids.length) return aviso('No encontré días libres. Agendalas desde cada receta.');
    const a = JSON.stringify(S); ids.forEach((r, i) => { S.plan[ds[i]] = [{r, n:S.por, m:'Almuerzo'}]; }); U.lis = l; U.sem = l; U.sel = ds[0]; U.mes = ds[0].slice(0,7); U.cal = 'semana'; guardar(); ui(); location.hash = '#calendario'; aviso(`${ids.length === 1 ? 'Agendada' : 'Agendé las '+ids.length} en la semana del ${semTxt(l)}.`, a); } });
