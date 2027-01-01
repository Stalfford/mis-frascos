// Lectura en voz alta. Los mp3 se grabaron con una voz sintética libre (Supertonic 3, voz F5).
// CORTES (audios.js): segundos de inicio y fin de cada parte. Partes de una receta: 0 ingredientes, 1 aderezo, 2 a 5 capas, 6 cierre.
const VOZ = (() => {
  const A = new Audio(), G = {}; let act = null, turno = 0, parte = -1, tic = 0;
  const MUDO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const pedir = k => G[k] ??= fetch(`audio/${k}.mp3`).then(r => { if (!r.ok) throw r.status; return r.blob(); }).then(b => URL.createObjectURL(new Blob([b], {type:'audio/mpeg'}))).catch(e => { delete G[k]; throw e; });
  const aviso = e => act?.cb?.(e, parte);
  function mira() { if (!act?.lista) return; const t = A.currentTime, c = CORTES[act.k]; if (t >= act.fin - .03) return para('fin'); const p = c.findLastIndex(x => t >= x[0] - .05); if (p !== parte) { parte = p; aviso('parte'); } }
  // k: archivo; p: parte suelta, o null para todo; cb(estado, parte): carga, suena, pausa, parte, fin, error
  async function toca(k, p, cb) {
    para('fin'); const mio = ++turno; act = {k, p, cb, lista:false}; parte = -1; aviso('carga');
    A.src = MUDO; A.play().catch(() => {}); // abre el audio dentro del toque, lo pide el iPhone
    let u; try { u = await pedir(k); } catch { if (mio === turno) para('error'); return; } if (mio !== turno) return;
    const c = CORTES[k], ini = p == null ? 0 : c[p][0]; act.fin = p == null ? c.at(-1)[1] : c[p][1];
    A.src = u; await new Promise(r => { A.onloadedmetadata = r; setTimeout(r, 2000); }); if (mio !== turno) return;
    A.currentTime = ini; act.lista = true; clearInterval(tic); tic = setInterval(mira, 60);
    try { await A.play(); } catch { if (mio === turno) aviso('pausa'); }
  }
  function para(e = 'fin') { turno++; clearInterval(tic); const a = act; act = null; A.pause(); a?.cb?.(e, parte); parte = -1; }
  A.onplaying = () => { if (act?.lista) aviso('suena'); }; A.onpause = () => { if (act?.lista) aviso('pausa'); }; A.onended = () => { if (act?.lista) para('fin'); };
  return {toca, para:() => para(), pausa() { if (act?.lista) A.paused ? A.play().catch(() => {}) : A.pause(); }, previa:k => { pedir(k).catch(() => {}); }, get k() { return act ? act.k+':'+(act.p ?? '') : ''; }};
})();
