// Ingredientes. u: unidad (t taza, u unidad, l lata, p puñado, c cucharada, d cucharadita).
// g: góndola. buy: [cuánto comprar por cada unidad de la receta, unidad de compra]. Las conversiones son aproximadas.
// dib: cómo se dibuja en el frasco [forma, color, color 2, tamaño, peso de la capa].
const ING = {
  garb:{n:'garbanzos',pre:'cocidos',u:'t',g:'Almacén',buy:[.67,'lata'],dib:['bola','#e0b06a','#c48f45',6.4,1.1]},
  lent:{n:'lentejas',pre:'cocidas',u:'t',g:'Almacén',buy:[.67,'lata'],dib:['bola','#8a5f34','#6b4623',3.6,1]},
  poro:{n:'porotos negros',u:'t',g:'Almacén',buy:[.67,'lata'],dib:['bola','#3a2a2e','#211518',5,1]},
  choc:{n:'choclo',u:'t',g:'Almacén',buy:[.8,'lata'],dib:['bola','#ffcf3f','#eda91c',4.6,.9]},
  arv:{n:'arvejas',pre:'cocidas',u:'t',g:'Almacén',buy:[.8,'lata'],dib:['bola','#7dbb3c','#57932a',4.6,.8]},
  edam:{n:'edamame o arvejas',u:'t',g:'Almacén',buy:[150,'g'],dib:['bola','#9ccb52','#6fa234',5.6,.9]},
  palm:{n:'palmitos',pre:'en rodajas',u:'t',g:'Almacén',buy:[.67,'lata'],dib:['disco','#f6edcf','#dfcf9f',10,1.1]},
  qui:{n:'quinoa',pre:'cocida',u:'t',g:'Almacén',crudo:1,buy:[60,'g'],dib:['grano','#e8cf9d','#a8683f',2.3,1]},
  arr:{n:'arroz integral',pre:'cocido',u:'t',g:'Almacén',crudo:1,buy:[70,'g'],dib:['arroz','#ecdcb6','#cdb283',3.4,1]},
  cous:{n:'cous cous',pre:'cocido',u:'t',g:'Almacén',crudo:1,buy:[65,'g'],dib:['grano','#f1dc9e','#d9b964',2.1,.8]},
  pas:{n:'pasta corta',pre:'cocida',u:'t',g:'Almacén',crudo:1,buy:[70,'g'],dib:['penne','#f3d58a','#d4a94c',7,1.3]},
  tsec:{n:'tomates secos',pre:'hidratados',u:'t',g:'Almacén',buy:[55,'g'],dib:['trozo','#a52c1e','#7a1b12',6.5,.7]},
  acei:{n:'aceitunas negras',u:'t',g:'Almacén',buy:[120,'g'],dib:['aro','#33262f','#6a5563',5,.4]},
  crou:{n:'croutons',u:'t',g:'Almacén',buy:[40,'g'],dib:['cubo','#dda354','#b97a31',8,.9]},
  atun:{n:'atún',pre:'escurrido',u:'l',g:'Almacén',buy:[1,'lata'],dib:['trozo','#d9a58d','#b87f68',7,1]},
  pollo:{n:'pollo',pre:'cocido en tiras',u:'t',g:'Carnicería y pescadería',crudo:1,buy:[200,'g'],dib:['tira','#f0d3a7','#cfa369',5.5,1.2]},
  salmon:{n:'salmón',pre:'cocido en trozos',u:'t',g:'Carnicería y pescadería',crudo:1,buy:[180,'g'],dib:['trozo','#f79a72','#dd724a',9,1.1]},
  huevo:{n:'huevo duro',ns:'huevos duros',c:'huevos',u:'u',g:'Lácteos y frescos',buy:[1,'u'],dib:['huevo','#fff','#f9b928',13,1.3]},
  tofu:{n:'tofu',pre:'dorado en cubos',u:'t',g:'Lácteos y frescos',buy:[250,'g'],dib:['cubo','#ecc98b','#c08a42',9,1.2]},
  feta:{n:'queso feta',u:'t',g:'Lácteos y frescos',buy:[140,'g'],dib:['miga','#fffdf4','#ddd6bd',5,.7]},
  fresco:{n:'queso fresco',u:'t',g:'Lácteos y frescos',buy:[140,'g'],dib:['cubo','#fffdf2','#e0d8bc',6.5,.8]},
  mozza:{n:'mozzarella',pre:'en cubos',u:'t',g:'Lácteos y frescos',buy:[120,'g'],dib:['cubo','#fffef8','#dedaca',8,.8]},
  boco:{n:'bocconcini',ns:'bocconcini',c:'bocconcini (bolitas de mozzarella)',u:'u',g:'Lácteos y frescos',buy:[10,'g'],dib:['bola','#fffef8','#dedaca',10,1.2]},
  parm:{n:'parmesano',pre:'rallado',u:'t',g:'Lácteos y frescos',buy:[90,'g'],dib:['espolvo','#f6e6b0','#d8bd6c',3]},
  pep:{n:'pepino',ns:'pepinos',pre:'en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['pepino','#d8ecaa','#3f8a35',8.4,1]},
  cher:{n:'tomate cherry',ns:'tomates cherry',u:'u',g:'Verdulería',buy:[15,'g'],dib:['cherry','#e33d27','#ff8a63',11.5,1.15]},
  ceb:{n:'cebolla morada',ns:'cebollas moradas',pre:'en tiras',u:'u',g:'Verdulería',buy:[1,'u'],dib:['aros','#a63a84','#f4d4e9',10,.7]},
  zan:{n:'zanahoria',ns:'zanahorias',pre:'rallada',prs:'ralladas',u:'u',g:'Verdulería',buy:[1,'u'],dib:['hebra','#f58220','#d8610d',3,.85]},
  rep:{n:'repollo morado',pre:'en tiras',u:'t',g:'Verdulería',buy:[80,'g'],dib:['hebra','#7d2b80','#b96bb8',3.6,1]},
  verd:{n:'cebolla de verdeo',ns:'cebollas de verdeo',u:'u',g:'Verdulería',buy:[1,'u'],dib:['aro','#a9d468','#5d9a34',5,.5]},
  pal:{n:'palta',ns:'paltas',pre:'en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['cubo','#d5de7c','#86a53a',9.4,1]},
  mor:{n:'morrón rojo',ns:'morrones rojos',pre:'en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['cubo','#ea3b25','#b72313',7.4,.85]},
  rem:{n:'remolacha',pre:'cocida en cubos',u:'t',g:'Verdulería',buy:[1,'u'],dib:['cubo','#9a1746','#650a2c',9,1.05]},
  bro:{n:'brócoli',pre:'al vapor',u:'t',g:'Verdulería',buy:[90,'g'],dib:['flor','#4b9234','#8dc061',9,1.15]},
  bat:{n:'batata',pre:'asada en cubos',u:'t',g:'Verdulería',buy:[1,'u'],dib:['cubo','#ef8d35','#c4621a',9.6,1.15]},
  cal:{n:'calabaza',pre:'asada en cubos',u:'t',g:'Verdulería',buy:[140,'g'],dib:['cubo','#f7a72f','#cf7c12',9.6,1.15]},
  papa:{n:'papa mediana',ns:'papas medianas',pre:'cocida en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['cubo','#f4dd90','#d2b355',9,1]},
  mango:{n:'mango',ns:'mangos',pre:'en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['cubo','#ffbf2e','#e7960f',9.4,1.05]},
  manz:{n:'manzana verde',ns:'manzanas verdes',pre:'en cubos',u:'u',g:'Verdulería',buy:[1,'u'],dib:['cubo','#f1f3c6','#86b33c',8,.8]},
  // hojas
  rucesp:{n:'rúcula o espinaca',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#4c9a3a','#2f7428',15,1]},
  ruc:{n:'rúcula',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#55a53e','#34792a',14,1]},
  espi:{n:'espinaca',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#357f35','#205a24',17,1]},
  kale:{n:'kale o espinaca',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#3f8450','#265f37',16,1]},
  lech:{n:'lechuga',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#86c44c','#5b9a31',17,1]},
  roma:{n:'lechuga romana',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#78b945','#4c8a2c',17,1]},
  lecruc:{n:'lechuga o rúcula',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#79bb46','#4a8c2e',16,1]},
  verdes:{n:'hojas verdes',u:'p',g:'Verdulería',buy:[30,'g'],dib:['hoja','#62ac3f','#3a7f2c',16,1]},
  alba:{n:'albahaca',u:'p',g:'Verdulería',buy:[.25,'atado'],dib:['hoja','#4fa23a','#2c7026',13,.8]},
  menta:{n:'menta fresca',u:'p',g:'Verdulería',buy:[.25,'atado'],dib:['hoja','#45a866','#267a45',11,.7]},
  // semillas y aderezos: alacena
  sesamo:{n:'semillas de sésamo',u:'c',g:'Alacena',dib:['espolvo','#fff3d0','#d9bd81',2.6]},
  semz:{n:'semillas de zapallo',u:'c',g:'Alacena',dib:['espolvo','#9fb15a','#6d7f33',4.4]},
  semg:{n:'semillas de girasol',u:'c',g:'Alacena',dib:['espolvo','#ded3bb','#a89878',4]},
  sem:{n:'semillas',u:'c',g:'Alacena',dib:['espolvo','#efdcb0','#b3905a',3.4]},
  oliva:{n:'aceite de oliva',u:'c',g:'Alacena'}, vin:{n:'vinagre',u:'c',g:'Alacena'}, bals:{n:'vinagre balsámico',u:'c',g:'Alacena'},
  mos:{n:'mostaza',u:'c',g:'Alacena'}, miel:{n:'miel',u:'c',g:'Alacena'}, soja:{n:'salsa de soja',u:'c',g:'Alacena'},
  aces:{n:'aceite de sésamo',u:'c',g:'Alacena'}, tah:{n:'tahini',u:'c',g:'Alacena'}, comino:{n:'comino',u:'c',g:'Alacena'}, curry:{n:'curry',u:'c',g:'Alacena'},
  sp:{n:'sal y pimienta',u:'x',g:'Alacena'}, pim:{n:'pimienta',u:'x',g:'Alacena'}, oreg:{n:'orégano',u:'x',g:'Alacena'}, ajo:{n:'ajo',u:'x',g:'Alacena'}, eneldo:{n:'eneldo (opcional)',u:'x',g:'Alacena'},
  agua:{n:'agua',u:'c',g:''},
  lim:{n:'jugo de limón',c:'limón',u:'c',g:'Verdulería',buy:[1/3,'u']},
  yog:{n:'yogur natural',u:'c',g:'Lácteos y frescos',buy:[15,'g']},
  pesto:{n:'pesto',u:'c',g:'Almacén',buy:[15,'g']},
};
// Aderezo: letra + cantidad. Mayúscula = cucharada, minúscula = cucharadita.
const ADE = {O:['oliva',1],o:['oliva',1/3],L:['lim',1],V:['vin',1],B:['bals',1],M:['mos',1],m:['mos',1/3],H:['miel',1],h:['miel',1/3],S:['soja',1],Z:['aces',1],z:['aces',1/3],
  Y:['yog',1],P:['pesto',1],W:['agua',1],T:['tah',1],c:['comino',1/3],u:['curry',1/3],G:['parm',1/16]};
const ADX = {s:'sp',p:'pim',r:'oreg',j:'ajo',e:'eneldo',w:'agua'};
// id|nombre|minutos|grupo|aderezo|capa 2;capa 3;capa 4;capa 5
const RAW = `1|Mediterránea con garbanzos|10|Legumbres|O2 L1 m1 s r|garb.5;pep.5 cher8;ceb.25;rucesp1 feta.25
2|Asiática con pollo y sésamo|10|Pollo|S1 Z1 H1 L1.5|pollo.5 pep.5;rep.5 zan.5;verd.25;verdes1 sesamo1
3|Caprese en frasco|10|Frescas|O2 B1 s r|cher10 boco8;pep.5;alba1;espi1
4|Mexicana con porotos|10|Legumbres|Y2 L1 c.5 s|poro.5 choc.5;mor.5;pal.5;lech1
5|Otoñal con quinoa y batata|10|Granos|T2 L1 h1 s w|qui.5 garb.5;bat.5;ceb.25;kale1 semz1
6|Pollo, palta y tomate|10|Pollo|Y2 L1 s|pollo.5 fresco.25;pep.5 cher8;pal.5 ceb.25;espi1
7|Lentejas, remolacha y feta|12|Legumbres|O2 M1 V1 s|rem.5 lent.5;pep.5 ceb.25;feta.25;espi1
8|Atún, huevo y papa|15|Pescado|Y2 m1 L1 s|atun.5 papa.5;zan.5 pep.5;huevo1;verdes1
9|Quinoa, brócoli y zanahoria|12|Granos|O2 L1 h1 s|qui.5 garb.25;zan.5 bro.5;ceb.25;kale1
10|César en frasco|10|Pollo|Y2 L1 G1 s j|pollo.5;pep.5 zan.5;crou.25;roma1 parm.25
11|Pasta, pesto y tomates secos|15|Pasta|P2 O1 W1|pas.75;tsec.25 mozza.25;pep.5;ruc1 sem1
12|Tofu teriyaki y repollo|12|Tofu|S1 H1 L1 z1|tofu.5;pep.5 zan.5;rep.5;verdes1 verd.25
13|Arroz integral, atún y pepino|12|Pescado|O2 L1 s r|atun.5 arr.5;pep.5 mor.25;ceb.25;verdes1
14|Garbanzos al curry|10|Legumbres|Y2 u.5 L1 s|garb.5;zan.5 pep.5;ceb.25 manz.25;espi1
15|Huevo, palmitos y tomate|10|Huevo|O2 L1 s r|palm.5;ceb.25 cher8 pep.5;huevo1;lecruc1
16|Pollo, mango y repollo|12|Pollo|Y2 L1 h1 s|pollo.5;zan.5 pep.5 mango.5;rep.5;verdes1
17|Griega con pollo|10|Pollo|O2 L1 r s|pollo.5;cher8 pep.5 ceb.25;feta.25 acei.25;rucesp1
18|Arroz, zanahoria y edamame|12|Granos|Z1 S1 L1 h1|arr.5 edam.5;zan.5;mor.25 pep.5;verdes1
19|Atún, choclo y morrón|10|Pescado|O2 L1 r s|choc.5 atun.5;mor.5 pep.5;ceb.25;verdes1
20|Lentejas, calabaza y espinaca|12|Legumbres|M1 H1 V1 O1|lent.5 cal.5;pep.5;ceb.25;espi1 semg1
21|Pasta caprese con pesto|15|Pasta|P2 O1 W1|pas.75;mozza.25 cher8;pep.5;ruc1 alba1
22|Quinoa, palta y tomate|10|Granos|O2 L1 s|qui.5;cher8 pep.5;pal.5 ceb.25;verdes1
23|Garbanzos, zanahoria y pepino|10|Legumbres|Y2 L1 m1 s|garb.5;zan.5 pep.5;ceb.25;espi1 sem1
24|Remolacha, huevo y rúcula|12|Huevo|O2 V1 m1 s|rem.5;pep.5 ceb.25;huevo1 fresco.25;ruc1
25|Pollo, palta y choclo|10|Pollo|Y2 L1 m1 s|pollo.5 choc.5;zan.5 mor.5;pal.5;verdes1
26|Garbanzos, palta y pepino|10|Legumbres|Y2 L1 s|garb.5;pep.5 cher8;pal.5 ceb.25;espi1
27|Pasta, atún y arvejas|12|Pescado|O2 L1 r s|pas.75 atun.5;arv.5 zan.5;pep.5;ruc1
28|Pollo, zanahoria y arroz integral|12|Pollo|Y2 m1 L1 s|pollo.5 arr.5;zan.5;mor.25 pep.5;verdes1
29|Quinoa, remolacha y queso fresco|12|Granos|O2 V1 m1 s|qui.5 rem.5;pep.5;ceb.25 fresco.25;ruc1
30|Mediterránea con lentejas|10|Legumbres|O2 L1 r s|lent.5;pep.5 cher8;ceb.25 feta.25;rucesp1
31|Tofu, pepino y zanahoria|12|Tofu|S1 L1 z1 h1|tofu.5;zan.5 pep.5;verd.25 rep.5;verdes1
32|Choclo, palta y tomate|10|Frescas|Y2 L1 s|choc.5;cher8 pep.5;pal.5 ceb.25;espi1
33|Huevo, rúcula y queso|10|Huevo|O2 V1 s|garb.5;ceb.25 pep.5 cher8;huevo1 fresco.25;ruc1
34|Pasta, brócoli y pesto|12|Pasta|P2 O1 W1 p|pas.75 bro.5;cher8 mozza.25;pep.5;ruc1
35|Pollo, remolacha y zanahoria|12|Pollo|Y2 m1 L1 s|pollo.5 rem.5;zan.5 pep.5;ceb.25;espi1
36|Arroz, atún y choclo|10|Pescado|O2 L1 r s|arr.5 atun.5 choc.5;pep.5;ceb.25;verdes1
37|Pollo, brócoli y zanahoria|12|Pollo|Y2 L1 m1 s|bro.5 pollo.5;zan.5;mor.25 pep.5;rucesp1
38|Quinoa, pepino y huevo|10|Huevo|O2 V1 s|qui.5;pep.5 cher8 ceb.25;huevo1 fresco.25;ruc1
39|Garbanzos, remolacha y rúcula|10|Legumbres|M1 h1 O1 V1|rem.5 garb.5;pep.5;ceb.25 feta.25;ruc1
40|Pasta, tomate y mozzarella|12|Pasta|P2 O1 W1|pas.75;cher8 mozza.25;pep.5;ruc1 alba1
41|Lentejas, palta y zanahoria|10|Legumbres|O2 L1 r s|lent.5 zan.5;pep.5 cher8;pal.5 ceb.25;verdes1
42|Tofu, arroz y repollo morado|12|Tofu|S1 z1 L1 h1|tofu.5 arr.5;zan.5 pep.5;rep.5 verd.25;verdes1
43|Choclo, huevo y pepino|10|Huevo|Y2 L1 s|choc.5;pep.5 cher8;huevo1 fresco.25 ceb.25;espi1
44|Pollo, quinoa y tomate|12|Pollo|M1 L1 O1 s|qui.5 pollo.5;pep.5 cher8;feta.25 ceb.25;verdes1
45|Garbanzos, palta y remolacha|10|Legumbres|Y2 m1 L1 s|garb.5 rem.5;pep.5 pal.5;ceb.25 feta.25;ruc1
46|Pasta, atún y brócoli|12|Pescado|O2 L1 r s|pas.75 atun.5 bro.5;cher8 pep.5;ceb.25;ruc1
47|Quinoa, choclo y palta|10|Granos|Y2 L1 s|qui.5 choc.5;cher8 pep.5;ceb.25 pal.5;espi1
48|Pollo, pepino y remolacha|12|Pollo|Y2 m1 L1 s|rem.5 pollo.5;zan.5 pep.5;ceb.25 feta.25;ruc1
49|Garbanzos, tomate y huevo|10|Huevo|O2 V1 s|garb.5;ceb.25 cher8 pep.5;huevo1 fresco.25;espi1
50|Arroz, zanahoria y tofu|12|Tofu|S1 z1 L1 h1|tofu.5 arr.5;zan.5 pep.5;rep.5 verd.25;verdes1
51|Lentejas, queso fresco y pepino|10|Legumbres|O2 V1 s|lent.5;pep.5 cher8 zan.5;ceb.25 fresco.25;ruc1
52|Pasta, choclo y rúcula|12|Pasta|O2 L1 r s|pas.75 choc.5;pep.5 cher8;feta.25 ceb.25;ruc1
53|Quinoa, tomate y mozzarella|10|Granos|P2 O1 W1|qui.5;pep.5 cher8;mozza.25 ceb.25;ruc1 alba1
54|Pollo, palta y repollo morado|12|Pollo|Y2 L1 m1 s|pollo.5;pep.5 zan.5 rep.5;pal.5 ceb.25;espi1
55|Garbanzos, zanahoria y quinoa|10|Legumbres|O2 L1 r s|qui.5 garb.5;pep.5 cher8 zan.5;ceb.25;ruc1
56|Pollo, tomate y albahaca|12|Pollo|Y2 L1 s|pollo.5;cher8 pep.5;ceb.25 fresco.25;espi1 alba1
57|Arroz, huevo y palta|12|Huevo|Y2 m1 L1 s|huevo1 arr.5;pep.5 cher8;pal.5 ceb.25;espi1
58|Cous cous, pollo y menta|10|Pollo|Y2 L1 o1 s|pollo.5 feta.25;cher8 pep.5;ceb.25 menta1;rucesp1|cous.5
59|Salmón, palta y pepino|12|Pescado|Y2 L1 s e|salmon.5 fresco.25;pep.5 cher8;pal.5 ceb.25;espi1
60|Tofu, repollo morado y zanahoria|12|Tofu|S1 z1 L1 h1|arr.5 tofu.5;pep.5 zan.5;rep.5 verd.25;verdes1
61|Quinoa, choclo y tomate|10|Granos|Y2 L1 s|qui.5 choc.5;pep.5 cher8;ceb.25 fresco.25;espi1`;
const GRUPOS = ['Pollo','Legumbres','Huevo','Pescado','Granos','Pasta','Tofu','Frescas'];
const REC = RAW.split('\n').map(l => {
  const [id,nombre,min,grupo,ad,cap,base] = l.split('|');
  const it = s => { const m = /^([a-z]+?)([\d.]+)$/.exec(s); if (!ING[m[1]]) throw Error(l); return [m[1], +m[2]]; };
  const ade = ad.split(' ').map(t => { const k = t[0]; return t.length === 1 ? [ADX[k], 0, 'x'] : [ADE[k][0], +t.slice(1)*ADE[k][1], ADE[k][1] === 1 ? 'c' : ADE[k][1] === 1/16 ? 'G' : 'd', +t.slice(1)]; });
  return {id:+id, nombre, min:+min, grupo, ade, capas:[base ? base.split(' ').map(it) : [], ...cap.split(';').map(c => c.split(' ').map(it))]};
});
const porId = Object.fromEntries(REC.map(r => [r.id, r]));
const items = r => r.capas.flat();
const tiene = (r, k) => items(r).some(i => i[0] === k);
