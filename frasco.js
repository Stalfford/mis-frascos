// Dibuja el frasco por capas en un canvas, a partir de los ingredientes de la receta.
const colAde = r => { const a = r.ade.map(x => x[0]), h = k => a.includes(k);
  return h('pesto') ? ['#7e9c35','#4f6b1c'] : h('soja') ? ['#5b341c','#2f190c'] : h('curry') ? ['#f0c84d','#c9972a'] : h('yog') ? ['#fbf5e4','#9db46a'] : h('tah') ? ['#ead6ab','#b99a61'] : h('bals') ? ['#7a4a27','#4a2a14'] : h('mos') ? ['#e0ac38','#a5761a'] : ['#d9bb52','#8a8a2c']; };
function bandas(r) {
  // cada ingrediente ocupa una franja; devuelve de abajo hacia arriba
  const out = [{capa:0, k:'ade', h:25}], mid = [], top = [], esp = [];
  r.capas.forEach((c, i) => c.forEach(([k]) => {
    const d = ING[k].dib;
    if (d[0] === 'espolvo' || (i === 4 && d[0] !== 'hoja')) esp.push({capa:i, k}); else (i === 4 ? top : mid).push({capa:i, k, w:d[4]});
  }));
  const W = mid.reduce((s, b) => s + b.w, 0), alto = 128;
  mid.forEach(b => b.h = alto*b.w/W); top.forEach(b => b.h = 40/top.length);
  let y = 236; const all = [...out, ...mid, ...top];
  all.forEach(b => { b.y1 = y; y -= b.h; b.y0 = y; });
  return {all, esp, tope:y};
}
function azar(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0)/4294967296; }; }
const FORMA = {
  bola(c,x,y,s,R,a,b){ c.fillStyle=b; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.fillStyle=a; c.beginPath(); c.arc(x-s*.12,y-s*.16,s*.84,0,7); c.fill(); c.fillStyle='#fff5'; c.beginPath(); c.arc(x-s*.35,y-s*.4,s*.25,0,7); c.fill(); },
  cubo(c,x,y,s,R,a,b){ c.save(); c.translate(x,y); c.rotate((R()-.5)*.8); const h=s*.95; c.fillStyle=b; c.beginPath(); c.roundRect(-h,-h*.8,h*2,h*1.9,2.2); c.fill(); c.fillStyle=a; c.beginPath(); c.roundRect(-h,-h*.9,h*2,h*1.45,2.2); c.fill(); c.restore(); },
  pepino(c,x,y,s,R,a,b){ c.save(); c.translate(x,y); c.rotate((R()-.5)*.8); const h=s*.97; c.fillStyle=b; c.beginPath(); c.roundRect(-h,-h,h*2,h*2,2.4); c.fill(); c.fillStyle=a; c.beginPath(); c.roundRect(-h,-h*.95,h*2,h*1.5,2); c.fill(); c.fillStyle='#f3f9da'; for(let i=-1;i<2;i++){c.beginPath();c.ellipse(i*h*.5,-h*.2,1.1,2.2,0,0,7);c.fill();} c.restore(); },
  trozo(c,x,y,s,R,a,b){ const p=[]; for(let i=0;i<6;i++){const q=i/6*6.283,l=s*(.7+R()*.55);p.push([x+Math.cos(q)*l*1.2,y+Math.sin(q)*l*.8]);} for(const [col,d] of [[b,1.4],[a,0]]){c.fillStyle=col;c.beginPath();p.forEach((q,i)=>c[i?'lineTo':'moveTo'](q[0],q[1]+d));c.closePath();c.fill();} },
  miga(c,x,y,s,R,a,b){ FORMA.trozo(c,x,y,s*(.7+R()*.5),R,a,b); },
  tira(c,x,y,s,R,a,b){ c.save(); c.translate(x,y); c.rotate((R()-.5)*1.1); c.fillStyle=b; c.beginPath(); c.roundRect(-s*2.3,-s*.6,s*4.6,s*1.5,s*.7); c.fill(); c.fillStyle=a; c.beginPath(); c.roundRect(-s*2.3,-s*.75,s*4.6,s*1.3,s*.65); c.fill(); c.strokeStyle=b+'99'; c.lineWidth=.8; c.beginPath(); c.moveTo(-s*1.5,-s*.1); c.lineTo(s*1.3,-s*.2); c.stroke(); c.restore(); },
  hebra(c,x,y,s,R,a,b){ const q=(R()-.5)*1.6, l=s*4.6, dx=Math.cos(q)*l, dy=Math.sin(q)*l*.6, k=(R()-.5)*9; c.lineCap='round'; c.lineWidth=s; c.strokeStyle=R()<.35?b:a; c.beginPath(); c.moveTo(x-dx,y-dy); c.quadraticCurveTo(x,y+k,x+dx,y+dy); c.stroke(); },
  aros(c,x,y,s,R,a,b){ const q=(R()-.5)*.6; for(const [col,w] of [[a,4],[b,1.6]]){ c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.ellipse(x,y,s*1.9,s*.62,q,0,7); c.stroke(); } },
  aro(c,x,y,s,R,a,b){ c.strokeStyle=b; c.lineWidth=s*.72; c.beginPath(); c.ellipse(x,y,s*.9,s*.72,R()*3,0,7); c.stroke(); c.strokeStyle=a; c.lineWidth=s*.34; c.stroke(); },
  cherry(c,x,y,s,R,a,b){ c.fillStyle='#b92513'; c.beginPath(); c.arc(x,y+.8,s,0,7); c.fill(); c.fillStyle=a; c.beginPath(); c.arc(x,y,s*.96,0,7); c.fill(); const g=R()*6; for(let i=0;i<3;i++){const q=g+i*2.094; c.fillStyle=b; c.beginPath(); c.ellipse(x+Math.cos(q)*s*.48,y+Math.sin(q)*s*.48,s*.36,s*.25,q+1.57,0,7); c.fill(); c.fillStyle='#ffe29a'; for(const e of[-.3,.3]){c.beginPath();c.arc(x+Math.cos(q+e)*s*.5,y+Math.sin(q+e)*s*.5,1,0,7);c.fill();}} },
  huevo(c,x,y,s,R,a,b){ c.fillStyle='#e6dfcd'; c.beginPath(); c.ellipse(x,y+1,s*1.06,s*.96,0,0,7); c.fill(); c.fillStyle=a; c.beginPath(); c.ellipse(x,y,s*1.02,s*.9,0,0,7); c.fill(); c.fillStyle=b; c.beginPath(); c.arc(x,y,s*.5,0,7); c.fill(); c.fillStyle='#ffd97a'; c.beginPath(); c.arc(x-s*.14,y-s*.15,s*.2,0,7); c.fill(); },
  disco(c,x,y,s,R,a,b){ c.fillStyle=b; c.beginPath(); c.arc(x,y+1,s,0,7); c.fill(); c.fillStyle=a; c.beginPath(); c.arc(x,y,s*.96,0,7); c.fill(); c.strokeStyle=b; c.lineWidth=1; c.beginPath(); c.arc(x,y,s*.5,0,7); c.stroke(); },
  penne(c,x,y,s,R,a,b){ c.save(); c.translate(x,y); c.rotate((R()-.5)*2.4); c.fillStyle=b; c.beginPath(); c.roundRect(-s*1.7,-s*.55,s*3.4,s*1.3,3); c.fill(); c.fillStyle=a; c.beginPath(); c.roundRect(-s*1.7,-s*.65,s*3.4,s*1.15,3); c.fill(); c.fillStyle='#a8792a'; c.beginPath(); c.ellipse(s*1.5,-s*.05,s*.25,s*.42,0,0,7); c.fill(); c.restore(); },
  flor(c,x,y,s,R,a,b){ c.strokeStyle=b; c.lineWidth=s*.5; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x+(R()-.5)*4,y+s*.95); c.stroke(); c.fillStyle='#35702a'; for(const [u,v,k] of [[-.55,.05,.5],[.55,.05,.5],[0,-.4,.62]]){c.beginPath();c.arc(x+u*s,y+v*s+1,s*k,0,7);c.fill();} c.fillStyle=a; for(const [u,v,k] of [[-.55,-.02,.45],[.55,-.02,.45],[0,-.45,.55]]){c.beginPath();c.arc(x+u*s,y+v*s,s*k,0,7);c.fill();} c.fillStyle='#77b44e'; for(let i=0;i<5;i++){c.beginPath();c.arc(x+(R()-.5)*s*1.4,y-R()*s*.7,1,0,7);c.fill();} },
  grano(c,x,y,s,R,a,b){ c.fillStyle=R()<.25?b:a; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.strokeStyle='#0002'; c.lineWidth=.5; c.stroke(); },
  arroz(c,x,y,s,R,a,b){ c.fillStyle=b; c.beginPath(); const q=R()*3; c.ellipse(x,y+.7,s*1.25,s*.55,q,0,7); c.fill(); c.fillStyle=a; c.beginPath(); c.ellipse(x,y,s*1.2,s*.5,q,0,7); c.fill(); },
  hoja(c,x,y,s,R,a,b){ c.save(); c.translate(x,y); c.rotate((R()-.5)*2.6); c.fillStyle=R()<.4?b:a; c.beginPath(); c.moveTo(0,s*.9); c.bezierCurveTo(-s*.95,s*.35,-s*.7,-s*.75,0,-s); c.bezierCurveTo(s*.7,-s*.75,s*.95,s*.35,0,s*.9); c.fill(); c.strokeStyle='#ffffff55'; c.lineWidth=1; c.beginPath(); c.moveTo(0,s*.8); c.lineTo(0,-s*.7); c.moveTo(0,s*.1); c.lineTo(s*.38,-s*.25); c.moveTo(0,s*.35); c.lineTo(-s*.38,0); c.stroke(); c.restore(); },
};
function camino(c){ c.beginPath(); c.moveTo(40,34); c.lineTo(160,34); c.lineTo(160,50); c.quadraticCurveTo(182,58,182,84); c.lineTo(182,214); c.quadraticCurveTo(182,238,158,238); c.lineTo(42,238); c.quadraticCurveTo(18,238,18,214); c.lineTo(18,84); c.quadraticCurveTo(18,58,40,50); c.closePath(); }
// op.hasta: hasta qué capa está servido (0 a 5). op.act: capa resaltada.
function dibujar(cv, r, op = {}) {
  const ancho = op.w || cv.clientWidth || 160, esc = Math.min(2, devicePixelRatio || 1), W = Math.round(ancho*esc);
  cv.width = W; cv.height = Math.round(W*1.25); const c = cv.getContext('2d'); c.scale(W/200, W/200);
  const {all, esp} = bandas(r), hasta = op.hasta ?? 5, act = op.act ?? null;
  c.fillStyle = '#0000001c'; c.beginPath(); c.ellipse(100,240,78,6,0,0,7); c.fill();
  camino(c); c.fillStyle = '#ffffffb0'; c.fill();
  all.forEach((b, i) => {
    if (b.capa >= hasta) return;
    const R = azar(r.id*97 + i*13 + 5), top = b.capa === 4;
    c.save(); c.globalAlpha = act === null || act === b.capa ? 1 : .2;
    if (!top) { camino(c); c.clip(); } else { c.beginPath(); c.rect(22,0,156,b.y1); c.clip(); }
    if (b.k === 'ade') { const [a, d] = colAde(r); c.fillStyle = a; c.fillRect(0,b.y0-2,200,b.h+6); c.fillStyle = d; for (let j=0;j<42;j++){ c.beginPath(); c.ellipse(20+R()*160,b.y0+2+R()*b.h,1+R()*.9,.9,R()*3,0,7); c.fill(); } }
    else { const [f, a, d, s] = ING[b.k].dib, ex = {hebra:2.1,aros:3,tira:3.2,penne:2.3,arroz:1.5,grano:1.7,hoja:1.1,trozo:1.7,aro:1.9}[f] || 2.05, ey = {hebra:1.2,aros:.62,tira:1.25,penne:1.35,arroz:1,grano:1.6,hoja:.62,trozo:1.2,bola:1.55,cherry:1.7,huevo:1.8,disco:1.7,flor:1.6}[f] || 1.75;
      if (!top) { c.fillStyle = d; c.globalAlpha *= .8; c.fillRect(0,b.y0,200,b.h+4); c.globalAlpha = act === null || act === b.capa ? 1 : .2; }
      const filas = Math.max(1, Math.round(b.h/(s*ey))), k = f === 'hoja' ? 1 : Math.min(1.12, Math.max(.8, b.h/filas/(s*ey)*1.06)), x0 = top ? 42 : 20, x1 = top ? 158 : 180;
      for (let z = 0; z < filas; z++) { const p = top ? z : filas-1-z; const y = b.y1 - (p+.5)*b.h/filas, n = Math.ceil((x1-x0)/(s*ex));
        for (let q = 0; q <= n; q++) FORMA[f](c, x0 + (q + (p%2 ? .5 : 0) + (R()-.5)*.35)*(x1-x0)/n, y + (R()-.5)*s*.45, s*k*(.92+R()*.16), R, a, d); } }
    c.restore();
  });
  if (hasta > 4) esp.forEach((b, i) => { const R = azar(r.id*31+i), [f, a, d, s] = ING[b.k].dib; c.globalAlpha = act === null || act === b.capa ? 1 : .2;
    for (let j=0;j<(f==='espolvo'?30:12);j++) { const x=52+R()*96, y=20+R()*30; if (f==='espolvo'){c.fillStyle=d;c.beginPath();c.ellipse(x,y+.6,s*.75,s*.45,R()*3,0,7);c.fill();c.fillStyle=a;c.beginPath();c.ellipse(x,y,s*.68,s*.4,R()*3,0,7);c.fill();} else FORMA[f](c,x,y,s,R,a,d); } c.globalAlpha = 1; });
  // vidrio
  camino(c); c.strokeStyle = op.borde || '#6f8f8a'; c.lineWidth = 2.6; c.stroke();
  c.strokeStyle = (op.borde || '#6f8f8a')+'99'; c.lineWidth = 2; for (const y of [40,47]) { c.beginPath(); c.moveTo(40,y); c.lineTo(160,y); c.stroke(); }
  c.fillStyle = '#ffffff66'; c.beginPath(); c.roundRect(27,74,7,118,4); c.fill(); c.beginPath(); c.roundRect(27,199,7,12,4); c.fill();
  c.fillStyle = '#ffffff38'; c.beginPath(); c.roundRect(166,92,5,96,3); c.fill();
}
const capaEnY = (r, y) => { const b = bandas(r).all.find(b => y >= b.y0 && y < b.y1); return b ? b.capa : y < 60 ? 4 : 0; };
