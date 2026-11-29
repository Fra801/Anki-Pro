/* Ayudantes para el libro «Las 77 máscaras del poder humano» (tema "mascaras").
   MK(n) devuelve la placa de la máscara n: un dibujo SVG propio de cada máscara, su número, su nombre y su lema.
   Se usa al comienzo de la respuesta, así el dibujo aparece recién al dar vuelta la tarjeta.
   Todo el HTML va con comillas simples (las tarjetas no admiten comillas dobles). */
(function () {
const ROM = n => [["L",50],["XL",40],["X",10],["IX",9],["V",5],["IV",4],["I",1]].reduce((s,[r,v]) => { while (n >= v) { s += r; n -= v; } return s; }, "");

// Formas base (lienzo 160 × 120)
const OVAL = "M80 10C114 10 134 32 134 60C134 92 110 112 80 112C50 112 26 92 26 60C26 32 46 10 80 10Z";
const HALF = "M18 50C18 34 44 26 80 34C116 26 142 34 142 50C142 70 124 82 106 80C94 79 88 70 80 70C72 70 66 79 54 80C36 82 18 70 18 50Z";
const eye = (x, y, w, h) => `M${x - w} ${y}Q${x} ${y - h} ${x + w} ${y}Q${x} ${y + h * .7} ${x - w} ${y}Z`;
const lg = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id='${id}' x1='0' y1='0' x2='${x2}' y2='${y2}'>` +
  stops.map(([o, c, a]) => `<stop offset='${o}' stop-color='${c}'${a != null ? ` stop-opacity='${a}'` : ""}/>`).join("") + "</linearGradient>";
const ribbons = c => `<path d='M18 50C6 56 4 72 12 88M18 52C10 62 12 78 22 90M142 50C154 56 156 72 148 88M142 52C150 62 148 78 138 90' fill='none' stroke='${c}' stroke-width='2.2' stroke-linecap='round'/>`;
const HOLE = "#1d1420";

const ART = {
// 1 · Sombra Obediente: media máscara partida en luz y sombra, con su sombra detrás; ojos bajos
1: `<defs>${lg("mkg1", [[0, "#d9d6dd"], [.5, "#9c97a3"], [.5, "#3a3442"], [1, "#221d28"]], 1, 0)}</defs>
<path d='${HALF}' transform='translate(7 8)' fill='#000' opacity='.28'/>
<path d='${HALF}' fill='url(#mkg1)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='${eye(54, 54, 15, 8)}' fill='${HOLE}'/><path d='${eye(106, 54, 15, 8)}' fill='${HOLE}'/>
<path d='M38 48Q54 43 70 48M90 48Q106 43 122 48' fill='none' stroke='#c9a45c' stroke-width='2' stroke-linecap='round'/>
${ribbons("#6b6474")}`,
// 2 · Tonto Leal: bufón con cascabeles, un ojo guiñado y sonrisa torcida
2: `<defs>${lg("mkg2", [[0, "#fff4dc"], [1, "#f0d39a"]])}</defs>
<path d='M40 34L22 6L58 24L80 2L102 24L138 6L120 34Z' fill='#b23a48' stroke='#7a2030' stroke-width='1.5'/>
<path d='M58 24L80 2L102 24Z' fill='#2f6f73'/>
<circle cx='22' cy='7' r='5' fill='#e0b13c'/><circle cx='80' cy='4' r='5' fill='#e0b13c'/><circle cx='138' cy='7' r='5' fill='#e0b13c'/>
<path d='M80 30C110 30 128 48 128 70C128 96 106 114 80 114C54 114 32 96 32 70C32 48 50 30 80 30Z' fill='url(#mkg2)' stroke='#c9a45c' stroke-width='1.5'/>
<circle cx='62' cy='64' r='7' fill='${HOLE}'/><path d='M90 64Q98 58 106 64' fill='none' stroke='${HOLE}' stroke-width='3.5' stroke-linecap='round'/>
<circle cx='52' cy='82' r='6' fill='#e88a8a' opacity='.55'/><circle cx='108' cy='82' r='6' fill='#e88a8a' opacity='.55'/>
<path d='M60 92Q78 104 102 86' fill='none' stroke='#7a2030' stroke-width='3' stroke-linecap='round'/>`,
// 3 · Estratega Víctima: rostro pálido y triste, una lágrima… y un destello calculador en el ojo
3: `<defs>${lg("mkg3", [[0, "#efe9f4"], [1, "#c9bcd6"]])}</defs>
<path d='${OVAL}' fill='url(#mkg3)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M46 40L70 46M114 40L90 46' stroke='#5b4a6b' stroke-width='3' stroke-linecap='round'/>
<path d='${eye(58, 58, 13, 9)}' fill='${HOLE}'/><path d='${eye(102, 58, 13, 9)}' fill='${HOLE}'/>
<path d='M45 56Q58 50 71 56M89 56Q102 50 115 56' fill='#c9bcd6' stroke='#5b4a6b' stroke-width='1.5'/>
<circle cx='104' cy='59' r='2.2' fill='#f2c14e'/>
<path d='M56 68Q52 78 56 82Q61 78 56 68Z' fill='#6fa8dc'/>
<path d='M66 94Q80 86 94 94' fill='none' stroke='#5b4a6b' stroke-width='2.5' stroke-linecap='round'/>`,
// 4 · Silencio Sonriente: porcelana serena, ojos cerrados que sonríen y boca sellada
4: `<defs>${lg("mkg4", [[0, "#ffffff"], [1, "#e7e1d6"]])}</defs>
<path d='${OVAL}' fill='url(#mkg4)' stroke='#c9a45c' stroke-width='2.5'/>
<circle cx='80' cy='32' r='3' fill='#c9a45c'/>
<path d='M46 58Q58 48 70 58M90 58Q102 48 114 58' fill='none' stroke='#3d3340' stroke-width='3' stroke-linecap='round'/>
<path d='M60 88Q80 100 100 88' fill='none' stroke='#b0485a' stroke-width='3' stroke-linecap='round'/>
<path d='M76 93L84 93' stroke='#c9a45c' stroke-width='2' stroke-linecap='round'/>`,
// 5 · Comandante Cobarde: gorra de mando con estrella, mirada de reojo y una gota de sudor
5: `<defs>${lg("mkg5", [[0, "#cfd3b0"], [1, "#9aa077"]])}</defs>
<path d='${OVAL}' fill='url(#mkg5)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M30 40C36 14 124 14 130 40Z' fill='#3e4a2c'/><rect x='24' y='38' width='112' height='8' rx='4' fill='#2a331d'/>
<path d='M80 18L83 26L91 26L85 31L87 39L80 34L73 39L75 31L69 26L77 26Z' fill='#e0b13c'/>
<path d='${eye(58, 62, 12, 9)}' fill='#fff'/><path d='${eye(102, 62, 12, 9)}' fill='#fff'/>
<circle cx='66' cy='62' r='4' fill='${HOLE}'/><circle cx='110' cy='62' r='4' fill='${HOLE}'/>
<path d='M48 52Q58 56 68 52M92 52Q102 56 112 52' fill='none' stroke='#3e4a2c' stroke-width='2.5' stroke-linecap='round'/>
<path d='M120 60Q116 68 120 72Q124 68 120 60Z' fill='#6fa8dc'/>
<path d='M64 94Q70 90 76 94Q82 98 88 94Q94 90 98 94' fill='none' stroke='#3e4a2c' stroke-width='2.5' stroke-linecap='round'/>`,
// 6 · Máscara de la Nada: apenas un contorno, sin rasgos
6: `<path class='mk-nada' d='${OVAL}' fill='currentColor' fill-opacity='.05' stroke='currentColor' stroke-opacity='.75' stroke-width='2.2' stroke-dasharray='5 6'/>
<path d='${eye(58, 58, 13, 8)}M${102 - 13} 58Q102 50 ${102 + 13} 58Q102 63.6 ${102 - 13} 58Z' fill='none' stroke='currentColor' stroke-opacity='.4' stroke-width='1.5' stroke-dasharray='2 4'/>`,
// 7 · Camaleón Silencioso: media máscara de escamas que cambia de color
7: `<defs>${lg("mkg7", [[0, "#3aa17e"], [.35, "#2f8fb3"], [.7, "#8a5bbf"], [1, "#e0a23c"]], 1, 0)}
<pattern id='mkp7' width='10' height='9' patternUnits='userSpaceOnUse'><circle cx='5' cy='4.5' r='3.6' fill='none' stroke='#fff' stroke-opacity='.28' stroke-width='1'/></pattern></defs>
<g class='mk-hue'><path d='${HALF}' fill='url(#mkg7)' stroke='#c9a45c' stroke-width='1.5'/><path d='${HALF}' fill='url(#mkp7)'/>${ribbons("#2f8fb3")}</g>
<path d='${eye(54, 52, 15, 9)}' fill='${HOLE}'/><path d='${eye(106, 52, 15, 9)}' fill='${HOLE}'/>
<circle cx='54' cy='52' r='3' fill='#f2c14e'/><circle cx='106' cy='52' r='3' fill='#f2c14e'/>`,
// 8 · Niño Oculto: carita redonda e inocente… pero una pupila dorada lo registra todo
8: `<defs>${lg("mkg8", [[0, "#fff1e6"], [1, "#f5cfb5"]])}</defs>
<circle cx='80' cy='64' r='44' fill='url(#mkg8)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M74 22Q80 8 90 16Q82 14 82 24' fill='none' stroke='#8a5a3c' stroke-width='3' stroke-linecap='round'/>
<circle cx='62' cy='60' r='11' fill='#fff' stroke='#3d3340' stroke-width='1.5'/><circle cx='98' cy='60' r='11' fill='#fff' stroke='#3d3340' stroke-width='1.5'/>
<circle cx='64' cy='62' r='6' fill='${HOLE}'/><circle cx='100' cy='62' r='6' fill='#c99a2e'/><circle cx='100' cy='62' r='2.6' fill='${HOLE}'/>
<circle cx='66' cy='59' r='2' fill='#fff'/><circle cx='102' cy='59' r='1.6' fill='#fff'/>
<circle cx='50' cy='80' r='7' fill='#f29b9b' opacity='.5'/><circle cx='110' cy='80' r='7' fill='#f29b9b' opacity='.5'/>
<path d='M72 88Q80 94 88 88' fill='none' stroke='#8a5a3c' stroke-width='2.5' stroke-linecap='round'/>`,
// 9 · Falso Adorador: oro, sonrisa exagerada y destellos… con una grieta que deja ver lo oscuro
9: `<defs>${lg("mkg9", [[0, "#fbe7a1"], [.5, "#e0b13c"], [1, "#a8792a"]], 1, 1)}</defs>
<path d='${OVAL}' fill='#2a2030'/>
<path d='M80 10C114 10 134 32 134 60C134 92 110 112 80 112C50 112 26 92 26 60C26 32 46 10 80 10Z' fill='url(#mkg9)' stroke='#7a5a1c' stroke-width='1.5'/>
<path d='M84 10L78 26L86 34L80 46' fill='none' stroke='#2a2030' stroke-width='2.5' stroke-linejoin='round'/>
<path d='M44 58Q58 46 72 58M88 58Q102 46 116 58' fill='none' stroke='#5a3e12' stroke-width='3.5' stroke-linecap='round'/>
<path d='M50 80Q80 112 110 80Q80 96 50 80Z' fill='#5a3e12'/>
<path d='M16 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3zM146 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM148 84l2 4 4 2-4 2-2 4-2-4-4-2 4-2z' fill='#e0b13c'/>`,
// 10 · Tirano Misericordioso: corazón en la frente y una sonrisa cálida… de la que cuelgan cadenas
10: `<defs>${lg("mkg10", [[0, "#fde3dc"], [1, "#eab3a6"]])}</defs>
<path d='M50 100L46 118M110 100L114 118' stroke='#8c7a6a' stroke-width='2' stroke-dasharray='5 3'/>
<path d='${OVAL}' fill='url(#mkg10)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M80 40C76 32 64 34 66 43C68 49 80 54 80 54C80 54 92 49 94 43C96 34 84 32 80 40Z' fill='#c0392b'/>
<path d='${eye(58, 64, 12, 8)}' fill='${HOLE}'/><path d='${eye(102, 64, 12, 8)}' fill='${HOLE}'/>
<path d='M58 88Q80 104 102 88' fill='none' stroke='#9b3b3b' stroke-width='3' stroke-linecap='round'/>
<ellipse cx='46' cy='114' rx='4' ry='6' fill='none' stroke='#8c7a6a' stroke-width='2'/><ellipse cx='114' cy='114' rx='4' ry='6' fill='none' stroke='#8c7a6a' stroke-width='2'/>`,
// 11 · Padre de Todos: barba patriarcal, cejas severas y un arco de autoridad sobre la cabeza
11: `<defs>${lg("mkg11", [[0, "#e3c29a"], [1, "#b88a5a"]])}</defs>
<path d='M30 30A50 30 0 0 1 130 30' fill='none' stroke='#e0b13c' stroke-width='3' stroke-linecap='round'/>
<path d='M80 18C110 18 128 36 128 62C128 90 108 112 80 112C52 112 32 90 32 62C32 36 50 18 80 18Z' fill='url(#mkg11)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M40 48L72 54M120 48L88 54' stroke='#4a3322' stroke-width='5' stroke-linecap='round'/>
<path d='${eye(58, 62, 11, 7)}' fill='${HOLE}'/><path d='${eye(102, 62, 11, 7)}' fill='${HOLE}'/>
<path d='M36 76C46 88 60 82 80 84C100 82 114 88 124 76C124 100 104 118 80 118C56 118 36 100 36 76Z' fill='#6b4a32'/>
<path d='M66 86Q80 80 94 86' fill='none' stroke='#3a2618' stroke-width='3' stroke-linecap='round'/>`,
// 12 · Hoja Risueña: la sonrisa es una cuchilla
12: `<defs>${lg("mkg12", [[0, "#ffffff"], [1, "#ece4e4"]])}${lg("mkb12", [[0, "#f4f6f8"], [.5, "#9aa6b2"], [1, "#e8ecef"]])}</defs>
<path d='${OVAL}' fill='url(#mkg12)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M44 44Q56 36 70 46M116 42Q104 34 90 46' fill='none' stroke='#2b2230' stroke-width='3' stroke-linecap='round'/>
<path d='M46 58Q58 50 70 60Q58 62 46 58ZM90 60Q102 50 114 58Q102 62 90 60Z' fill='${HOLE}'/>
<path d='M36 74Q80 120 128 70Q86 96 36 74Z' fill='url(#mkb12)' stroke='#59636e' stroke-width='1.5'/>
<path d='M52 82L55 89M64 87L66 94M76 90L77 97M88 90L88 97M100 87L99 94M112 81L110 88' stroke='#59636e' stroke-width='1.5'/>
<path d='M126 72L134 66' stroke='#b0303a' stroke-width='3' stroke-linecap='round'/>`,
// 13 · Anciano Confundido: arrugas y niebla, un ojo entrecerrado… y el otro lúcido
13: `<defs>${lg("mkg13", [[0, "#ece6da"], [1, "#c8bfae"]])}</defs>
<path d='${OVAL}' fill='url(#mkg13)' stroke='#c9a45c' stroke-width='1.5'/>
<path d='M50 30Q80 24 110 30M46 38Q80 32 114 38' fill='none' stroke='#8c8270' stroke-width='1.8' stroke-linecap='round'/>
<path d='${eye(58, 58, 13, 8)}' fill='${HOLE}'/><path d='M45 56Q58 52 71 56L71 58Q58 56 45 58Z' fill='#c8bfae' stroke='#6e6556' stroke-width='1.5'/>
<path d='${eye(102, 58, 13, 9)}' fill='${HOLE}'/><circle cx='102' cy='58' r='3' fill='#f2c14e'/>
<path d='M66 92Q80 96 94 92' fill='none' stroke='#6e6556' stroke-width='2.5' stroke-linecap='round'/>
<g class='mk-niebla' fill='none' stroke='#9fc3d9' stroke-width='3' stroke-linecap='round' opacity='.75'>
<path d='M6 78Q20 70 34 78T62 78'/><path d='M100 104Q114 96 128 104T156 104'/><path d='M120 22Q132 14 144 22T156 20'/></g>`,
// 14 · Comandante Silencioso: negro y oro, mirada intensa, sin boca
14: `<defs>${lg("mkg14", [[0, "#3a3340"], [1, "#141016"]])}</defs>
<path d='${OVAL}' fill='url(#mkg14)' stroke='#e0b13c' stroke-width='3'/>
<path d='M50 34L110 34' stroke='#e0b13c' stroke-width='2.5' stroke-linecap='round'/>
<circle cx='66' cy='34' r='2.4' fill='#e0b13c'/><circle cx='80' cy='34' r='3.2' fill='#e0b13c'/><circle cx='94' cy='34' r='2.4' fill='#e0b13c'/>
<path class='mk-brillo' d='M42 60Q58 52 74 60Q58 64 42 60ZM86 60Q102 52 118 60Q102 64 86 60Z' fill='#f2c14e'/>
<path d='M80 72L80 84' stroke='#e0b13c' stroke-width='1.5' stroke-opacity='.4'/>`,
// 15 · Fantasma Célebre: rostro translúcido que se desvanece, coronado de laureles
15: `<defs>${lg("mkg15", [[0, "#ffffff", .95], [.6, "#dfe7f2", .6], [1, "#dfe7f2", 0]])}</defs>
<g class='mk-flota'>
<path d='M80 14C112 14 130 36 130 62C130 86 118 104 104 112C98 104 92 116 80 108C68 116 62 104 56 112C42 104 30 86 30 62C30 36 48 14 80 14Z' fill='url(#mkg15)' stroke='#c9d6e6' stroke-opacity='.6' stroke-width='1.5'/>
<ellipse cx='62' cy='58' rx='9' ry='12' fill='#3b4a5e' opacity='.75'/><ellipse cx='98' cy='58' rx='9' ry='12' fill='#3b4a5e' opacity='.75'/>
<path d='M72 86Q80 92 88 86' fill='none' stroke='#3b4a5e' stroke-opacity='.5' stroke-width='2.5' stroke-linecap='round'/>
<g fill='#c99a2e'>${[[38,36,-40],[46,26,-25],[56,19,-12],[68,14,-4],[122,36,40],[114,26,25],[104,19,12],[92,14,4]].map(([x,y,r]) => `<ellipse cx='${x}' cy='${y}' rx='6' ry='3' transform='rotate(${r} ${x} ${y})'/>`).join("")}</g></g>`
};

// ——— Máscaras 16 a 77: piezas reutilizables ———
const GOLD = "#c9a45c", ORO = "#e0b13c";
const cara = (n, a, b, d = OVAL, rim = GOLD) => `<defs>${lg("mkg" + n, [[0, a], [1, b]])}</defs><path d='${d}' fill='url(#mkg${n})' stroke='${rim}' stroke-width='1.5'/>`;
const ojos = (y = 58, w = 13, h = 8, f = HOLE) => `<path d='${eye(58, y, w, h)}' fill='${f}'/><path d='${eye(102, y, w, h)}' fill='${f}'/>`;
const cerrados = (c = "#3d3340", y = 58) => `<path d='M46 ${y}Q58 ${y - 9} 70 ${y}M90 ${y}Q102 ${y - 9} 114 ${y}' fill='none' stroke='${c}' stroke-width='3' stroke-linecap='round'/>`;
const tristes = (c = "#3d3340", y = 56) => `<path d='M46 ${y}Q58 ${y + 8} 70 ${y}M90 ${y}Q102 ${y + 8} 114 ${y}' fill='none' stroke='${c}' stroke-width='3' stroke-linecap='round'/>`;
const brillo = (x = 102, y = 58, r = 2.6) => `<circle cx='${x}' cy='${y}' r='${r}' fill='#f2c14e'/>`;
const boca = (d, c = "#5a3e4a", w = 3) => `<path d='${d}' fill='none' stroke='${c}' stroke-width='${w}' stroke-linecap='round'/>`;
const SONRISA = "M62 88Q80 100 98 88", RECTA = "M66 92L94 92", TRISTE = "M64 96Q80 86 96 96";
const lagrima = (x = 56, y = 68, c = "#6fa8dc") => `<path d='M${x} ${y}Q${x - 4} ${y + 10} ${x} ${y + 14}Q${x + 5} ${y + 10} ${x} ${y}Z' fill='${c}'/>`;
const estrella = (x, y, r = 5, c = ORO) => `<path d='M${x} ${y - r}L${x + r * .3} ${y - r * .3}L${x + r} ${y}L${x + r * .3} ${y + r * .3}L${x} ${y + r}L${x - r * .3} ${y + r * .3}L${x - r} ${y}L${x - r * .3} ${y - r * .3}Z' fill='${c}'/>`;
const laurel = (c = ORO) => `<g fill='${c}'>${[[36, 40, -48], [42, 29, -32], [51, 21, -18], [62, 15, -6], [124, 40, 48], [118, 29, 32], [109, 21, 18], [98, 15, 6]].map(([x, y, r]) => `<ellipse cx='${x}' cy='${y}' rx='6' ry='2.8' transform='rotate(${r} ${x} ${y})'/>`).join("")}</g>`;
const corona = (c = ORO, extra = "") => `<path d='M52 26L56 8L68 20L80 4L92 20L104 8L108 26Z' fill='${c}' ${extra}/>`;
const grieta = (c = "#2a2030") => `<path d='M86 12L78 30L88 40L76 58L84 70' fill='none' stroke='${c}' stroke-width='2' stroke-linejoin='round'/>`;
const venda = (x = 106, y = 82, r = 28) => `<g transform='rotate(${r} ${x} ${y})'><rect x='${x - 14}' y='${y - 5}' width='28' height='10' rx='3' fill='#f3e6cf' stroke='#c9b08a'/><path d='M${x - 4} ${y - 3}v6M${x + 4} ${y - 3}v6' stroke='#c9b08a'/></g>`;
const media = (n, a, b, rib = "#6b6474") => `<defs>${lg("mkg" + n, [[0, a], [1, b]], 1, 0)}</defs><path d='${HALF}' fill='url(#mkg${n})' stroke='${GOLD}' stroke-width='1.5'/>${ribbons(rib)}`;

Object.assign(ART, {
// 16 · Dueño Distante: un rostro pequeño y lejano del que bajan hilos hacia tres intermediarios
16: `<defs>${lg("mkg16", [[0, "#3b4a6b"], [1, "#1e2638"]])}</defs>
<path d='M80 70L36 104M80 70L80 108M80 70L124 104' stroke='${GOLD}' stroke-width='1.2' stroke-dasharray='3 3'/>
<rect x='28' y='100' width='16' height='12' rx='3' fill='#6b7894'/><rect x='72' y='104' width='16' height='12' rx='3' fill='#6b7894'/><rect x='116' y='100' width='16' height='12' rx='3' fill='#6b7894'/>
<g transform='translate(48 6) scale(.4)'><path d='${OVAL}' fill='url(#mkg16)' stroke='${ORO}' stroke-width='3'/><path d='${eye(58, 58, 13, 7)}' fill='#f2c14e'/><path d='${eye(102, 58, 13, 7)}' fill='#f2c14e'/></g>`,
// 17 · Castigador Diferido: reloj de arena en la frente y mirada fría
17: `${cara(17, "#c9ccd3", "#8b909b")}<path d='M72 22H88L80 34L88 46H72L80 34Z' fill='none' stroke='#3a3f4a' stroke-width='2.5' stroke-linejoin='round'/><path d='M75 43H85L80 37Z' fill='${ORO}'/>
<path d='M44 60Q58 54 72 60Q58 63 44 60ZM88 60Q102 54 116 60Q102 63 88 60Z' fill='${HOLE}'/>${boca(RECTA, "#3a3f4a")}`,
// 18 · Castigador Suave: rosa suave, ojos amables… y un guante de terciopelo
18: `${cara(18, "#fde8ee", "#f0b9c8")}${cerrados("#8a4a5e")}${boca("M66 90Q80 96 94 90", "#a3485f")}
<path d='M118 84C118 76 126 74 130 78L134 70C136 66 142 68 140 74L138 84C138 96 130 102 122 100C116 98 116 90 118 84Z' fill='#7a3550' stroke='${GOLD}' stroke-width='1'/>`,
// 19 · Espejo de la Aprobación: espejo plateado que devuelve brillo
19: `${cara(19, "#f4f6fa", "#aab4c3")}<path d='M44 24L64 104' stroke='#fff' stroke-width='8' opacity='.55'/>
${ojos(58, 13, 8, "#4a5568")}${boca(SONRISA, "#4a5568")}${estrella(22, 30, 6)}${estrella(140, 22, 5)}${estrella(142, 92, 4)}`,
// 20 · Amante Sagrado: dos anillos enlazados en la frente y estrellas de destino
20: `${cara(20, "#fde0e0", "#e79a9a")}<circle cx='74' cy='34' r='7' fill='none' stroke='${ORO}' stroke-width='2.5'/><circle cx='86' cy='34' r='7' fill='none' stroke='${ORO}' stroke-width='2.5'/>
${cerrados("#7a2e3a")}${boca(SONRISA, "#a8323e")}${estrella(18, 40, 5)}${estrella(144, 50, 5)}${estrella(30, 98, 3.5)}${estrella(134, 102, 3.5)}`,
// 21 · Belleza Triste: media máscara azul pálido con una perla por lágrima
21: `${media(21, "#e4ecf7", "#a9bcd8", "#7f93b5")}${ojos(54, 15, 9)}
<path d='M40 50L36 46M46 47L44 42M54 46L54 41M114 46L118 42M106 46L108 41' stroke='#3d4a63' stroke-width='1.5' stroke-linecap='round'/>
<circle cx='52' cy='70' r='4' fill='#fff' stroke='#c9d4e6'/><circle cx='51' cy='69' r='1.2' fill='#fff'/>`,
// 22 · Intocable: rostro blanco tras un velo
22: `${cara(22, "#ffffff", "#e6e1ea")}${ojos(58, 12, 7, "#5a5466")}${boca(RECTA, "#8b8496")}<circle cx='80' cy='32' r='3' fill='${ORO}'/>
<g stroke='#b8aecb' stroke-width='1' opacity='.7'>${[30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130].map(x => `<path d='M${x} 2V118'/>`).join("")}</g>
<path d='M24 4H136' stroke='${GOLD}' stroke-width='3' stroke-linecap='round'/>`,
// 23 · Espejo: superficie plateada sin rasgos propios, solo reflejos
23: `${cara(23, "#eef1f5", "#9aa5b4", OVAL, "#8b96a6")}<path d='M40 30L58 100M54 22L74 108' stroke='#fff' stroke-width='6' opacity='.5'/>
<path d='${eye(58, 58, 13, 8)}' fill='#c8d0db' stroke='#8b96a6'/><path d='${eye(102, 58, 13, 8)}' fill='#c8d0db' stroke='#8b96a6'/>`,
// 24 · Salvador Delicado: verde suave, mirada tierna y una curita en la mejilla
24: `${cara(24, "#e6f4ea", "#a9d5b5")}${tristes("#3e6b4c", 56)}${boca("M66 90Q80 98 94 90", "#3e6b4c")}${venda(104, 82, -20)}
<path d='M30 100C24 92 30 84 38 88C40 80 50 82 48 92C46 100 34 106 30 100Z' fill='#d46a6a' opacity='.8'/>`,
// 25 · Sanador Destrozado: sonrisa amable sobre un rostro agrietado y vendado
25: `${cara(25, "#f2ece2", "#cbbca5")}${grieta("#6e5a46")}${ojos(58, 12, 8)}${boca(SONRISA, "#7a5a3c")}${venda(54, 34, -30)}${venda(110, 84, 20)}`,
// 26 · Oyente Cuidadoso: orejas grandes y boca sellada
26: `<path d='M28 46C12 44 10 76 28 76Z M132 46C148 44 150 76 132 76Z' fill='#e6c9a8' stroke='${GOLD}' stroke-width='1.5'/>
${cara(26, "#f6e6d2", "#dcbf9c")}${ojos(58, 12, 8)}${boca("M70 92L90 92", "#7a5a3c", 3.5)}<path d='M24 54C18 58 18 66 24 70M136 54C142 58 142 66 136 70' fill='none' stroke='#a8805a' stroke-width='2'/>`,
// 27 · Imán Pasivo: rostro sereno rodeado de ondas que atraen
27: `<g fill='none' stroke='${ORO}' stroke-opacity='.45'><circle cx='80' cy='61' r='60' stroke-width='1'/><circle cx='80' cy='61' r='68' stroke-width='.8' stroke-dasharray='3 4'/></g>
${cara(27, "#6b4c8a", "#3a2652")}${cerrados("#f2d68a")}${boca("M70 92Q80 96 90 92", "#f2d68a", 2.5)}`,
// 28 · Anhelante Silencioso: boca cosida y mirada hacia una estrella lejana
28: `${cara(28, "#efe4d6", "#cdb79c")}${estrella(132, 14, 7)}
<path d='${eye(58, 58, 13, 8)}' fill='${HOLE}'/><path d='${eye(102, 58, 13, 8)}' fill='${HOLE}'/><circle cx='64' cy='54' r='2.4' fill='#fff'/><circle cx='108' cy='54' r='2.4' fill='#fff'/>
${boca("M64 92L96 92", "#7a5a3c", 2.5)}<path d='M68 88L70 96M76 88L78 96M84 88L86 96M92 88L94 96' stroke='#7a5a3c' stroke-width='1.6'/>`,
// 29 · Depredador Empático: mirada tierna… con orejas de lobo detrás y colmillos
29: `<path d='M34 30L30 2L58 20ZM126 30L130 2L102 20Z' fill='#4a3f4f'/>
${cara(29, "#f3e2d4", "#d3b39a")}${tristes("#5a3e4a", 56)}${brillo(102, 62, 2.2)}${boca(SONRISA, "#7a2e3a")}<path d='M70 92L72 99L75 93M85 93L88 99L90 92' fill='#fff' stroke='#7a2e3a' stroke-width='1'/>`,
// 30 · Máscara de Agua: media máscara azul con olas
30: `${media(30, "#9fd3f0", "#2f6fa8", "#3f8fc8")}<g class='mk-niebla' fill='none' stroke='#fff' stroke-opacity='.6' stroke-width='2'><path d='M26 62Q36 56 46 62T66 62'/><path d='M94 66Q104 60 114 66T134 66'/></g>
${ojos(52, 15, 9)}<path d='M80 84Q76 92 80 96Q84 92 80 84Z' fill='#2f6fa8'/>`,
// 31 · Arquitecto Silencioso: cuadrícula de plano y escuadra en la frente
31: `<defs>${lg("mkg31", [[0, "#2f5d8a"], [1, "#1b3a5c"]])}<pattern id='mkp31' width='10' height='10' patternUnits='userSpaceOnUse'><path d='M10 0H0V10' fill='none' stroke='#9cc3e6' stroke-opacity='.35' stroke-width='.8'/></pattern></defs>
<path d='${OVAL}' fill='url(#mkg31)' stroke='${GOLD}' stroke-width='1.5'/><path d='${OVAL}' fill='url(#mkp31)'/>
<path d='M70 40L90 40L70 22Z' fill='none' stroke='${ORO}' stroke-width='2'/>${ojos(60, 13, 7, "#0e1d30")}${boca(RECTA, "#9cc3e6", 2.5)}`,
// 32 · Loco Sagrado: un ojo en espiral, otro estrellado, cabello salvaje
32: `<path d='M40 26L30 6M56 16L52 0M80 12V0M104 16L110 0M120 26L132 8' stroke='#6b4a8a' stroke-width='3' stroke-linecap='round'/>
${cara(32, "#fff3c4", "#e8c56a")}<path d='M58 58m-9 0a9 9 0 1 1 9 9a6 6 0 1 1 -6 -6a3 3 0 1 1 3 3' fill='none' stroke='${HOLE}' stroke-width='2.5'/>${estrella(102, 58, 9, HOLE)}
${boca("M60 92L68 86L76 94L84 86L92 94L100 88", "#7a2e3a", 2.8)}`,
// 33 · Monje de Piedra: piedra gris con vetas, ojos cerrados en calma
33: `${cara(33, "#a9a49c", "#6f6a62", OVAL, "#58534c")}<g fill='#58534c' opacity='.5'><circle cx='44' cy='40' r='2'/><circle cx='118' cy='46' r='1.6'/><circle cx='50' cy='96' r='2.2'/><circle cx='112' cy='92' r='1.8'/><circle cx='96' cy='28' r='1.4'/></g>
<path d='M34 70Q50 66 56 76M120 34Q112 44 126 50' fill='none' stroke='#58534c' stroke-width='1.4'/>${cerrados("#2e2b27", 60)}${boca(RECTA, "#2e2b27")}<circle cx='80' cy='36' r='3' fill='#2e2b27'/>`,
// 34 · Trono Vacío: el trono queda libre y la máscara flota detrás
34: `<g opacity='.35'><path d='${OVAL}' transform='translate(48 2) scale(.4)' fill='#b9a6d0'/></g>
<path d='M50 40V112M110 40V112M50 40Q80 26 110 40M50 76H110M56 76V112M104 76V112' fill='none' stroke='${ORO}' stroke-width='3' stroke-linecap='round'/><path d='M50 76H110V84H50Z' fill='${ORO}' opacity='.35'/>
<circle cx='50' cy='38' r='4' fill='${ORO}'/><circle cx='110' cy='38' r='4' fill='${ORO}'/>`,
// 35 · Corona del Oyente: corona, orejas atentas y boca serena
35: `${cara(35, "#f4e3c8", "#d7b582")}${corona()}${ojos(60, 12, 7)}${boca("M70 92L90 92", "#7a5a3c")}
<path d='M22 52C14 58 14 70 22 76M14 46C2 56 2 72 14 82M138 52C146 58 146 70 138 76M146 46C158 56 158 72 146 82' fill='none' stroke='${ORO}' stroke-width='2' stroke-linecap='round'/>`,
// 36 · Fantasma de la Red: rostro casi transparente rodeado de nodos conectados
36: `<g stroke='${ORO}' stroke-width='1' opacity='.7'><path d='M12 20L40 36M148 18L120 36M10 98L36 84M150 100L124 84M12 20L10 98M148 18L150 100'/></g>
<g fill='${ORO}'><circle cx='12' cy='20' r='4'/><circle cx='148' cy='18' r='4'/><circle cx='10' cy='98' r='4'/><circle cx='150' cy='100' r='4'/></g>
<path d='${OVAL}' fill='#cfe0f2' fill-opacity='.18' stroke='#cfe0f2' stroke-opacity='.6' stroke-width='1.5'/>${ojos(58, 12, 7, "#cfe0f2")}`,
// 37 · Titiritero: la cruceta y los hilos dominan la escena
37: `${cara(37, "#3e2f45", "#1f1624")}<path d='M30 8H130M80 2V14' stroke='${ORO}' stroke-width='4' stroke-linecap='round'/>
<path d='M36 8V118M58 8V118M102 8V118M124 8V118' stroke='#e8dcc8' stroke-width='1' opacity='.75'/>
<path d='M44 58Q58 52 72 58Q58 62 44 58ZM88 58Q102 52 116 58Q102 62 88 58Z' fill='#f2c14e'/>${boca("M64 90Q84 98 98 86", "#e0b964", 2.5)}`,
// 38 · Guardián del Ritual: velas encendidas sobre un rostro ornamentado y severo
38: `${cara(38, "#e9d2a8", "#b98a4a")}<g fill='#f3e6cf'><rect x='54' y='14' width='8' height='14' rx='2'/><rect x='76' y='10' width='8' height='18' rx='2'/><rect x='98' y='14' width='8' height='14' rx='2'/></g>
<g class='mk-brillo' fill='#f29b2e'><path d='M58 14Q54 8 58 2Q62 8 58 14Z'/><path d='M80 10Q76 4 80 -2Q84 4 80 10Z'/><path d='M102 14Q98 8 102 2Q106 8 102 14Z'/></g>
<path d='M40 44Q58 38 72 46M120 44Q102 38 88 46' fill='none' stroke='#5a3a1a' stroke-width='3' stroke-linecap='round'/>${ojos(58, 12, 7)}${boca(RECTA, "#5a3a1a")}
<path d='M40 76L48 70L56 76L64 70L72 76L80 70L88 76L96 70L104 76L112 70L120 76' fill='none' stroke='${ORO}' stroke-width='1.5'/>`,
// 39 · Farsante Noble: media máscara dorada con aureola… y sombras de cuernos
39: `<path d='M44 36L36 14L54 30ZM116 36L124 14L106 30Z' fill='#4a2a2a' opacity='.6'/><ellipse cx='80' cy='18' rx='34' ry='7' fill='none' stroke='${ORO}' stroke-width='3'/>
${media(39, "#fbe7a1", "#c99a2e", "#c99a2e")}${ojos(52, 15, 9)}${brillo(54, 52, 2)}${brillo(106, 52, 2)}`,
// 40 · Máscara del Sanador: cruz verde en la frente y una grieta escondida
40: `${cara(40, "#ffffff", "#dfe8e2")}<path d='M74 24H86V32H94V44H86V52H74V44H66V32H74Z' fill='#3aa17e'/>
<path d='M116 60L108 72L116 82' fill='none' stroke='#9aa' stroke-width='1.5'/>${cerrados("#3d4a44", 64)}${boca(SONRISA, "#3d6b55")}`,
// 41 · Araña Generosa: rostro con moño de regalo, tejido sobre una telaraña
41: `<g fill='none' stroke='#d8cbe6' stroke-opacity='.55' stroke-width='1'><path d='M80 61L0 0M80 61L160 0M80 61L0 120M80 61L160 120M80 61L0 61M80 61L160 61'/><circle cx='80' cy='61' r='70'/><circle cx='80' cy='61' r='82'/></g>
${cara(41, "#f6e0ee", "#d9a9c6")}<path d='M80 30C70 16 58 24 66 32Q72 34 80 30Q88 34 94 32C102 24 90 16 80 30Z' fill='#c0392b'/><circle cx='80' cy='30' r='3.5' fill='#8e2a1f'/>
${ojos(60, 12, 7)}${brillo(58, 60, 2)}${brillo(102, 60, 2)}${boca(SONRISA, "#7a2e5a")}`,
// 42 · Envenenador Piadoso: rosario en la frente y una gota verde que cae
42: `${cara(42, "#e7dcef", "#b39cc8")}<g fill='#5a3e7a'>${[52, 60, 68, 76, 84, 92, 100, 108].map((x, i) => `<circle cx='${x}' cy='${30 + Math.abs(i - 3.5) * 1.5}' r='2.6'/>`).join("")}</g>
<path d='M44 52Q58 48 72 54M88 54Q102 48 116 52' fill='none' stroke='#3d2a52' stroke-width='3' stroke-linecap='round'/>${ojos(60, 12, 6)}
<path d='M70 92Q80 88 90 92' fill='none' stroke='#5a3e7a' stroke-width='3' stroke-linecap='round'/><path d='M80 96Q76 104 80 108Q84 104 80 96Z' fill='#6fbf4a'/>`,
// 43 · Payaso Desarmante: nariz roja, sonrisa pintada… y ojos que calculan
43: `${cara(43, "#ffffff", "#ece6e6")}<path d='M46 46L58 38L70 46L58 54ZM90 46L102 38L114 46L102 54Z' fill='#3a7bd5' opacity='.85'/>
<circle cx='58' cy='60' r='5' fill='${HOLE}'/><circle cx='102' cy='60' r='5' fill='${HOLE}'/>${brillo(58, 60, 1.8)}${brillo(102, 60, 1.8)}
<circle cx='80' cy='74' r='8' fill='#d63a3a'/><path d='M50 88Q80 112 110 88' fill='none' stroke='#d63a3a' stroke-width='5' stroke-linecap='round'/>`,
// 44 · Eco: el mismo rostro repetido en ecos que se desvanecen
44: `<path d='${OVAL}' transform='translate(-22 6) scale(1)' fill='none' stroke='${ORO}' stroke-opacity='.25' stroke-width='1.5'/><path d='${OVAL}' transform='translate(22 6)' fill='none' stroke='${ORO}' stroke-opacity='.25' stroke-width='1.5'/>
<path d='${OVAL}' transform='translate(-11 3)' fill='none' stroke='${ORO}' stroke-opacity='.45' stroke-width='1.5'/><path d='${OVAL}' transform='translate(11 3)' fill='none' stroke='${ORO}' stroke-opacity='.45' stroke-width='1.5'/>
${cara(44, "#f0e8f6", "#c7b6da")}${ojos(58, 12, 7)}<path d='M66 90Q80 98 94 90' fill='none' stroke='#5a3e7a' stroke-width='2.5'/><path d='M100 90Q106 94 112 90M118 90Q122 93 126 90' fill='none' stroke='#5a3e7a' stroke-width='1.6' opacity='.5'/>`,
// 45 · Vacío: rostro negro sin rasgos, con un abismo en el centro
45: `<defs><radialGradient id='mkr45'><stop offset='0' stop-color='#000'/><stop offset='.7' stop-color='#1a1222'/><stop offset='1' stop-color='#3a2a48'/></radialGradient></defs>
<path d='${OVAL}' fill='url(#mkr45)' stroke='${ORO}' stroke-width='2'/><g class='mk-nada' fill='none' stroke='${ORO}' stroke-opacity='.3'><circle cx='80' cy='61' r='14'/><circle cx='80' cy='61' r='26'/><circle cx='80' cy='61' r='38'/></g>`,
// 46 · Confesor: una ventanita abierta en el rostro deja ver el corazón herido
46: `${cara(46, "#f6e2d4", "#d9ae94")}${tristes("#5a3e4a", 54)}${boca("M68 92Q80 96 92 92", "#7a3e3e")}
<rect x='96' y='72' width='22' height='20' rx='2' fill='#3a2030' stroke='${GOLD}'/><path d='M118 72L128 66V98L118 92Z' fill='#f6e2d4' stroke='${GOLD}'/>
<path d='M107 78C104 74 98 76 100 81C101 84 107 88 107 88C107 88 113 84 114 81C116 76 110 74 107 78Z' fill='#d63a3a'/><path d='M104 80L110 84' stroke='#3a2030' stroke-width='1'/>`,
// 47 · Coleccionista Emocional: frascos con corazones guardados
47: `${cara(47, "#efe4f4", "#c6abd6")}${cerrados("#4a3a5a", 56)}${boca("M68 84Q80 90 92 84", "#5a3e7a")}
<g stroke='${GOLD}' stroke-width='1.2'>${[50, 72, 94].map((x, i) => `<rect x='${x}' y='94' width='16' height='20' rx='4' fill='#fff' fill-opacity='.35'/><rect x='${x + 3}' y='90' width='10' height='5' fill='${ORO}'/><path d='M${x + 8} ${105 - 0}c-2 -3 -6 -1 -4 2l4 4l4 -4c2 -3 -2 -5 -4 -2Z' fill='${["#d63a3a", "#3a7bd5", "#3aa17e"][i]}' stroke='none'/>`).join("")}</g>`,
// 48 · Interrogador Cortés: monóculo, sonrisa amable y un signo de pregunta
48: `${cara(48, "#f4ecdc", "#d6c29a")}<path d='M74 34Q74 24 82 24Q90 24 88 32Q86 36 82 38V42' fill='none' stroke='#5a4a2a' stroke-width='3' stroke-linecap='round'/><circle cx='82' cy='47' r='2' fill='#5a4a2a'/>
${ojos(60, 12, 7)}<circle cx='102' cy='60' r='14' fill='none' stroke='${ORO}' stroke-width='2.5'/><path d='M116 64Q124 80 120 100' fill='none' stroke='${ORO}' stroke-width='1.2'/>${boca(SONRISA, "#7a5a3c")}`,
// 49 · Sanguijuela Benevolente: sonrisa cálida que, por debajo, absorbe
49: `${cara(49, "#fde7d0", "#e8b98a")}${cerrados("#7a4a2a", 56)}${boca(SONRISA, "#a8463a")}
<path d='M80 112C80 104 80 100 80 96' stroke='#c0392b' stroke-width='3' stroke-dasharray='2 4' class='mk-brillo'/><path d='M80 118Q74 112 80 104Q86 112 80 118Z' fill='#c0392b'/>
<path d='M30 80C22 82 20 92 28 96H44' fill='none' stroke='#a8463a' stroke-width='2'/><rect x='14' y='96' width='34' height='8' rx='4' fill='#e8b98a' stroke='${GOLD}'/>`,
// 50 · Líder Tácito: rostro sereno hacia el que se orientan los demás
50: `<g fill='#8a7aa0' opacity='.75'>${[[18, 30], [14, 70], [26, 104], [142, 30], [146, 70], [134, 104]].map(([x, y]) => `<circle cx='${x}' cy='${y}' r='6'/>`).join("")}</g>
<g stroke='${ORO}' stroke-width='1' stroke-dasharray='2 3' opacity='.7'><path d='M24 32L40 40M20 70H32M30 100L40 92M136 32L120 40M140 70H128M130 100L120 92'/></g>
${cara(50, "#ece6f2", "#c3b5d4")}${ojos(58, 12, 6)}${boca(RECTA, "#4a3a5a", 2.5)}`,
// 51 · Agitador Pacífico: sonrisa tranquila y ondas que se expanden desde una piedrita
51: `${cara(51, "#e6f2ee", "#a8cfc2")}${cerrados("#2e5a4c", 56)}${boca(SONRISA, "#2e5a4c")}
<g fill='none' stroke='${ORO}' class='mk-nada'><ellipse cx='80' cy='112' rx='14' ry='3'/><ellipse cx='80' cy='112' rx='28' ry='5' opacity='.6'/><ellipse cx='80' cy='112' rx='44' ry='7' opacity='.35'/></g><circle cx='80' cy='111' r='3' fill='#6b6474'/>`,
// 52 · Enemigo Agradecido: sonrisa dulce, manos en gratitud… y una daga en la sombra
52: `<path d='M132 6L140 14L110 44L104 38Z' fill='#6b6474' opacity='.8'/><path d='M104 38L98 50L110 44Z' fill='${ORO}'/>
${cara(52, "#f5ead8", "#d6bc92")}<path d='M44 58Q58 52 72 58Q58 61 44 58ZM88 58Q102 52 116 58Q102 61 88 58Z' fill='${HOLE}'/>${brillo(102, 58, 1.8)}${boca(SONRISA, "#7a5a3c")}
<path d='M66 120L76 96Q80 92 84 96L94 120' fill='#e8d2b0' stroke='${GOLD}' stroke-width='1.5' stroke-linejoin='round'/><path d='M80 96V120' stroke='${GOLD}' stroke-width='1'/>`,
// 53 · Idiota Sabio: gorro de burro y sonrisa boba… con un ojo de búho
53: `${cara(53, "#fff6e2", "#ecd4a4")}<path d='M54 30L80 0L106 30Z' fill='#d8c27a' stroke='#8a7a3a' stroke-width='1.5'/><text x='80' y='25' font-size='12' font-weight='700' text-anchor='middle' fill='#8a7a3a' font-family='serif'>?</text><circle cx='58' cy='62' r='6' fill='${HOLE}'/><circle cx='102' cy='60' r='10' fill='#fff' stroke='#5a4a2a' stroke-width='2'/><circle cx='102' cy='60' r='5' fill='#c99a2e'/><circle cx='102' cy='60' r='2' fill='${HOLE}'/>
${boca("M60 88Q72 100 82 90Q90 84 98 92", "#7a5a3c")}`,
// 54 · Rebelde Sonriente: sonrisa amplia y un rayo escondido en la mejilla
54: `${cara(54, "#fff0e0", "#f2c7a0")}${cerrados("#5a3a2a", 56)}${boca("M58 86Q80 104 102 86", "#a8463a", 3.5)}
<path d='M118 66L110 80H118L112 94L126 76H118L124 66Z' fill='${ORO}' stroke='#a87a1a' stroke-width='1'/>`,
// 55 · Espejo de la Locura: espejo deformante con corona dada vuelta
55: `<path d='M52 4L56 22L68 10L80 26L92 10L104 22L108 4Z' fill='${ORO}' transform='rotate(180 80 15)'/>
<defs>${lg("mkg55", [[0, "#e0f0ff"], [.5, "#c9b6f0"], [1, "#f0c9e6"]], 1, 1)}</defs>
<path d='M80 30C110 26 136 44 130 64C126 80 136 96 116 108C96 118 70 104 56 112C38 118 26 96 32 76C38 60 22 40 44 34C56 30 66 32 80 30Z' fill='url(#mkg55)' stroke='${GOLD}' stroke-width='1.5'/>
<ellipse cx='60' cy='62' rx='8' ry='13' fill='${HOLE}' transform='rotate(-12 60 62)'/><ellipse cx='104' cy='66' rx='12' ry='6' fill='${HOLE}' transform='rotate(14 104 66)'/>${boca("M58 94Q70 84 82 96T108 90", "#7a2e5a", 3)}`,
// 56 · Poeta Asesino: una pluma cruza el rostro como una daga, con tinta que gotea
56: `${cara(56, "#f4efe6", "#d2c6b0")}${ojos(58, 12, 7)}${boca(RECTA, "#3a2f2a", 2.5)}
<path d='M136 6C116 14 96 34 78 62L74 70L82 66C110 46 130 26 136 6Z' fill='#2b2230' stroke='${ORO}' stroke-width='1.2'/><path d='M74 70L66 84' stroke='${ORO}' stroke-width='2'/>
<path d='M64 88Q60 96 64 100Q68 96 64 88Z' fill='#1b1520'/>`,
// 57 · Fuego Complaciente: rostro sereno que se inclina… con llamas encendidas dentro
57: `${cara(57, "#f5e6d8", "#d8b49a")}<path d='M46 58Q58 50 70 58Q58 62 46 58ZM90 58Q102 50 114 58Q102 62 90 58Z' fill='#e2552b' class='mk-brillo'/>${boca("M68 90Q80 94 92 90", "#7a3e2a")}
<g class='mk-brillo'><path d='M60 22Q56 10 64 2Q64 12 70 14Q72 6 78 2Q76 14 84 18Q88 10 94 8Q92 18 100 22Q90 28 80 26Q68 28 60 22Z' fill='#f29b2e'/><path d='M70 22Q70 14 76 10Q78 18 84 20Q88 16 90 14Q90 22 80 24Q74 24 70 22Z' fill='#e2552b'/></g>`,
// 58 · Embaucador Cultural: bandas de dibujos tradicionales, una de ellas al revés, y ojo pícaro
58: `${cara(58, "#e8d2b0", "#c39a62")}<path d='M30 40L40 32L50 40L60 32L70 40L80 32L90 40L100 32L110 40L120 32L130 40' fill='none' stroke='#8a2f2f' stroke-width='2.5'/>
<path d='M30 78L40 86L50 78L60 86L70 78L80 86L90 78L100 86L110 78L120 86L130 78' fill='none' stroke='#2f5d8a' stroke-width='2.5'/>${ojos(58, 12, 7)}<path d='M88 52Q102 46 114 52' fill='none' stroke='#3a2a1a' stroke-width='2.5'/>${brillo(104, 58, 2)}
${boca("M66 98Q84 104 96 94", "#5a3a1a", 2.5)}`,
// 59 · Mártir Enmascarado: corona de espinas, ojos cerrados y una lágrima
59: `${cara(59, "#efe6e0", "#c8b6aa")}<path d='M30 34Q80 14 130 34' fill='none' stroke='#5a4a3a' stroke-width='3'/><path d='M40 28L36 20M56 22L54 13M72 19L72 10M88 19L90 10M104 22L108 13M120 28L126 20' stroke='#5a4a3a' stroke-width='2' stroke-linecap='round'/>
${tristes("#4a3a3a", 58)}${lagrima(60, 66)}${boca(RECTA, "#6a4a4a")}`,
// 60 · Sembrador de Dudas: susurra, y de una semilla nace un signo de pregunta
60: `${cara(60, "#eef2e2", "#c3cfa2")}${ojos(56, 12, 6)}<path d='M92 88Q98 86 100 90Q98 94 92 92Z' fill='#5a6a3a'/><path d='M104 86Q112 84 116 88M104 92Q112 94 116 92' fill='none' stroke='#5a6a3a' stroke-width='1.4' opacity='.7'/>
<path d='M80 118V108' stroke='#3aa17e' stroke-width='2.5'/><path d='M74 104Q74 96 80 96Q86 96 86 102Q86 106 80 108' fill='none' stroke='#3aa17e' stroke-width='2.5' stroke-linecap='round'/><ellipse cx='80' cy='118' rx='6' ry='2.5' fill='#8a6a3a'/>`,
// 61 · Semilla que Muere: la semilla se hunde en la tierra y de ella brota vida
61: `<path d='M0 92Q80 84 160 92V120H0Z' fill='#5a3e2a'/><path d='M0 92Q80 84 160 92' fill='none' stroke='${GOLD}' stroke-width='1.2'/>
<ellipse cx='80' cy='104' rx='16' ry='10' fill='#a87a4a' stroke='${GOLD}' stroke-width='1.2'/><path d='M70 102Q80 98 90 102' fill='none' stroke='#5a3e2a' stroke-width='1.5'/>
<path d='M80 94V30' stroke='#3aa17e' stroke-width='3'/><path d='M80 62C64 60 56 48 58 40C70 40 80 50 80 62ZM80 48C96 46 104 34 102 26C90 26 80 36 80 48Z' fill='#3aa17e'/><circle cx='80' cy='26' r='5' fill='${ORO}'/>`,
// 62 · Espejo Roto: superficie de espejo hecha pedazos
62: `${cara(62, "#eef1f5", "#9aa5b4", OVAL, "#8b96a6")}<g fill='none' stroke='#3a4250' stroke-width='1.5'><path d='M80 61L80 10M80 61L40 22M80 61L28 66M80 61L50 108M80 61L104 112M80 61L132 76M80 61L124 24'/><path d='M66 50L74 72L94 70L92 48Z'/></g>
<path d='${eye(58, 58, 12, 7)}' fill='${HOLE}' opacity='.8'/><path d='${eye(102, 58, 12, 7)}' fill='${HOLE}' opacity='.8'/><path d='M106 46L118 40L114 52Z' fill='#fff' opacity='.7'/>`,
// 63 · Maestro Silencioso: boca cerrada, ojos atentos y una lámpara encendida
63: `${cara(63, "#f3ead8", "#d3bf96")}${cerrados("#4a3a2a", 56)}${boca(RECTA, "#5a4a3a", 2.5)}
<path d='M70 104H90L86 112H74Z' fill='${ORO}' stroke='#8a6a2a'/><path d='M80 104Q74 96 80 88Q86 96 80 104Z' fill='#f29b2e' class='mk-brillo'/>`,
// 64 · General Apacible: estrella de mando, rama de olivo y mirada serena
64: `${cara(64, "#e6e8d8", "#b4b892")}<path d='M30 40C36 18 124 18 130 40Z' fill='#4a5a3a'/><rect x='26' y='38' width='108' height='7' rx='3.5' fill='#2e3a24'/>${estrella(80, 28, 7)}
${cerrados("#2e3a24", 60)}${boca("M68 90Q80 96 92 90", "#2e3a24")}<path d='M118 96Q128 82 142 78' fill='none' stroke='#6b8a3a' stroke-width='2'/><g fill='#6b8a3a'><ellipse cx='126' cy='86' rx='5' ry='2.2' transform='rotate(-40 126 86)'/><ellipse cx='134' cy='80' rx='5' ry='2.2' transform='rotate(-20 134 80)'/><ellipse cx='122' cy='94' rx='5' ry='2.2' transform='rotate(-60 122 94)'/></g>`,
// 65 · Guardián sin Título: un escudo sin insignia protege el rostro
65: `<path d='M80 2L140 18V60C140 92 112 112 80 120C48 112 20 92 20 60V18Z' fill='#3a4a6b' stroke='${GOLD}' stroke-width='2'/>
<g transform='translate(18 14) scale(.775)'>${cara(65, "#eae3d6", "#c9b99c")}${ojos(58, 12, 7)}${boca(RECTA, "#5a4a3a")}</g>`,
// 66 · Rey No Escrito: la corona está, pero apenas se adivina
66: `${cara(66, "#efe6d2", "#c9b089")}${corona("none", `stroke='${ORO}' stroke-width='2' stroke-dasharray='3 3'`)}${ojos(58, 12, 6)}${brillo(58, 58, 1.8)}${brillo(102, 58, 1.8)}${boca("M68 90Q80 94 92 90", "#5a4a3a")}`,
// 67 · Madre Invisible: rostro translúcido que abraza a pequeñas figuras
67: `<path d='${OVAL}' fill='#f7d6e0' fill-opacity='.35' stroke='#f2a7bd' stroke-opacity='.7' stroke-width='1.5'/>${cerrados("#b0607a", 54)}${boca("M70 76Q80 82 90 76", "#b0607a", 2.5)}
<path d='M80 46C77 40 69 42 71 48C72 51 80 55 80 55C80 55 88 51 89 48C91 42 83 40 80 46Z' fill='#e2557a'/>
<path d='M28 86Q80 128 132 86' fill='none' stroke='#f2a7bd' stroke-width='4' stroke-linecap='round'/><g fill='#f2c14e'><circle cx='64' cy='96' r='5'/><circle cx='80' cy='100' r='5'/><circle cx='96' cy='96' r='5'/></g>`,
// 68 · Jardinero Cultural: hojas y una flor brotan del rostro
68: `${cara(68, "#e8f2dc", "#a8c98a")}<path d='M30 50C22 30 40 14 56 18M130 50C138 30 120 14 104 18' fill='none' stroke='#4a7a3a' stroke-width='2.5'/>
<g fill='#4a7a3a'><ellipse cx='34' cy='32' rx='7' ry='3.5' transform='rotate(-50 34 32)'/><ellipse cx='126' cy='32' rx='7' ry='3.5' transform='rotate(50 126 32)'/><ellipse cx='46' cy='20' rx='6' ry='3' transform='rotate(-20 46 20)'/><ellipse cx='114' cy='20' rx='6' ry='3' transform='rotate(20 114 20)'/></g>
<g fill='#e2557a'><circle cx='80' cy='14' r='4'/><circle cx='86' cy='18' r='4'/><circle cx='74' cy='18' r='4'/><circle cx='80' cy='22' r='4'/></g><circle cx='80' cy='18' r='3' fill='${ORO}'/>${cerrados("#3a5a2a", 58)}${boca(SONRISA, "#3a5a2a")}`,
// 69 · Recolector de Semillas: una canasta con semillas guardadas
69: `${cara(69, "#f2e8d2", "#d1b98a")}${ojos(54, 12, 6)}${boca("M70 76Q80 82 90 76", "#5a4a2a", 2.5)}
<path d='M44 92H116L108 118H52Z' fill='#a87a4a' stroke='${GOLD}' stroke-width='1.2'/><path d='M50 100H110M54 108H106' stroke='#7a5530' stroke-width='1.2'/>
<g fill='#5a3e2a'><ellipse cx='62' cy='90' rx='4' ry='2.5'/><ellipse cx='74' cy='88' rx='4' ry='2.5'/><ellipse cx='86' cy='89' rx='4' ry='2.5'/><ellipse cx='98' cy='90' rx='4' ry='2.5'/></g><circle cx='80' cy='86' r='3' fill='${ORO}'/>`,
// 70 · Escriba del Legado: pergamino y pluma
70: `${cara(70, "#f4ecda", "#d6c29a")}${ojos(54, 12, 6)}${boca(RECTA, "#5a4a2a", 2.5)}
<rect x='46' y='86' width='68' height='26' rx='3' fill='#f8f1de' stroke='#a8905a'/><circle cx='46' cy='99' r='6' fill='#e8dcbc' stroke='#a8905a'/><circle cx='114' cy='99' r='6' fill='#e8dcbc' stroke='#a8905a'/>
<path d='M56 94H100M56 100H96M56 106H88' stroke='#8a7a5a' stroke-width='1.2'/><path d='M120 70C110 80 102 92 98 104L104 100C110 88 118 80 120 70Z' fill='#2b2230' stroke='${ORO}'/>`,
// 71 · Engañador Humilde: cabeza gacha… y una sombra que crece detrás
71: `<path d='${OVAL}' transform='translate(90 68) scale(1.12) translate(-80 -61)' fill='#000' opacity='.3'/>
<g transform='rotate(14 80 61)'>${cara(71, "#efe4d2", "#cbb592")}${tristes("#5a4a3a", 62)}${boca("M70 94Q80 90 90 94", "#5a4a3a", 2.5)}</g>
<path d='M120 70Q124 64 128 70' fill='none' stroke='#f2c14e' stroke-width='2'/>`,
// 72 · Vencedor Marcado: cicatrices cosidas y laureles
72: `${cara(72, "#f0dcc8", "#c9a07a")}${laurel()}<path d='M44 40L68 76M100 72L120 96' stroke='#8a4a3a' stroke-width='2.5'/>
<path d='M48 48L54 44M54 56L60 52M60 64L66 60M104 80L110 76M110 88L116 84' stroke='#8a4a3a' stroke-width='1.6'/>${ojos(58, 12, 7)}${boca("M66 92Q80 98 94 92", "#6a3a2a")}`,
// 73 · Espejo Moral: rostro plateado con una balanza en la frente
73: `${cara(73, "#f2f4f8", "#aeb8c6", OVAL, "#8b96a6")}<path d='M80 18V40M66 26H94' stroke='${ORO}' stroke-width='2'/><path d='M60 34L66 26L72 34ZM88 34L94 26L100 34Z' fill='${ORO}'/><path d='M60 34H72M88 34H100' stroke='${ORO}' stroke-width='2'/>
${ojos(60, 12, 7, "#3a4250")}${boca(RECTA, "#3a4250", 2.5)}<path d='M40 50L56 104' stroke='#fff' stroke-width='5' opacity='.5'/>`,
// 74 · Siervo Eterno: se inclina con una bandeja… y una corona se eleva sobre él
74: `${estrella(80, 6, 4)}<path d='M66 26L68 14L74 20L80 12L86 20L92 14L94 26Z' fill='${ORO}' opacity='.8' class='mk-brillo'/>
<g transform='translate(12 22) scale(.85) rotate(-10 80 64)'>${cara(74, "#ece4d8", "#c4b398")}${cerrados("#5a4a3a", 62)}${boca("M70 92Q80 96 90 92", "#5a4a3a", 2.5)}</g>
<path d='M30 112H96' stroke='${GOLD}' stroke-width='3' stroke-linecap='round'/><path d='M44 112Q63 92 82 112' fill='${ORO}' opacity='.6'/>`,
// 75 · Paria Honorable: un rostro erguido, solo, frente a otros que se inclinan
75: `<g opacity='.45' fill='#8a8396'>${[[24, 72, 24], [42, 82, 28], [20, 100, 20]].map(([x, y, r]) => `<g transform='rotate(${r} ${x} ${y})'><ellipse cx='${x}' cy='${y}' rx='11' ry='13'/></g>`).join("")}</g>
<path d='M56 116H150' stroke='${GOLD}' stroke-width='1.5'/><g transform='translate(36 0) scale(.92)'>${cara(75, "#e6e2ec", "#b4abc4")}${ojos(58, 12, 7)}${boca(RECTA, "#3a3448")}</g>`,
// 76 · Rompedor de Espejos: el marco estalla y vuelan los pedazos
76: `<rect x='34' y='12' width='92' height='98' rx='46' fill='none' stroke='${GOLD}' stroke-width='3'/>
${cara(76, "#f0f2f6", "#a6b0bf", OVAL, "#8b96a6")}<g fill='none' stroke='#3a4250' stroke-width='1.6'><path d='M104 40L80 61L60 50M80 61L66 92M80 61L118 80'/></g>
<g fill='#d6dde8' stroke='#8b96a6'><path d='M134 18L148 10L144 26Z'/><path d='M140 52L156 50L148 62Z'/><path d='M136 96L152 102L140 110Z'/></g>${ojos(58, 12, 7)}${boca("M66 92L94 92", "#3a4250", 3)}`,
// 77 · Sin Forma: apenas un resplandor que respira, más allá de todo rostro
77: `<defs><radialGradient id='mkr77'><stop offset='0' stop-color='#fff8e0'/><stop offset='.45' stop-color='#f2d68a' stop-opacity='.7'/><stop offset='1' stop-color='#e0b13c' stop-opacity='0'/></radialGradient></defs>
<g class='mk-flota'><circle cx='80' cy='60' r='54' fill='url(#mkr77)'/><path class='mk-nada' d='${OVAL}' fill='none' stroke='#fff8e0' stroke-opacity='.6' stroke-width='1.2' stroke-dasharray='1 7' stroke-linecap='round'/></g>`
});

const INFO = {
1: ["La Sombra Obediente", "Cómo ocultar la inteligencia detrás de la lealtad"],
2: ["El Tonto Leal", "Cómo hacerse el tonto para mantenerse cerca del poder"],
3: ["El Estratega Víctima", "Cómo ganar el control pareciendo impotente"],
4: ["El Silencio Sonriente", "Cómo ganar sin decir nada y sonreír de todos modos"],
5: ["El Comandante Cobarde", "Cómo evitar el riesgo y aun así mantenerse en el poder"],
6: ["La Máscara de la Nada", "Cómo desaparecer a plena vista y volverse intocable"],
7: ["El Camaleón Silencioso", "Cómo adaptar tu rostro sin perderte a ti mismo"],
8: ["El Niño Oculto", "Cómo la inocencia se convierte en arma y protección"],
9: ["El Falso Adorador", "Cuando el elogio se convierte en estrategia de supervivencia"],
10: ["El Tirano Misericordioso", "Cómo la amabilidad se convierte en una forma de control"],
11: ["El Padre de Todos", "Cuando el poder se disfraza de protección"],
12: ["La Hoja Risueña", "Cuando el humor esconde el cuchillo"],
13: ["El Anciano Confundido", "Cuando la confusión se convierte en un arma de control"],
14: ["El Comandante Silencioso", "El que gobierna sin alzar la voz"],
15: ["El Fantasma Célebre", "El que sigue gobernando aun después de desaparecer"]
};

Object.assign(INFO, {
16: ["El Dueño Distante", "El que es dueño de todo, pero parece no ser dueño de nada"],
17: ["El Castigador Diferido", "El que espera… y luego golpea con precisión"],
18: ["El Castigador Suave", "El que castiga sin parecer cruel jamás"],
19: ["El Espejo de la Aprobación", "El que refleja la imagen que anhelas"],
20: ["El Amante Sagrado", "El que te hace sentir que es el destino mismo"],
21: ["La Belleza Triste", "La que usa la suavidad como armadura y como arma"],
22: ["El Intocable", "Aquel que te atrae, pero a quien no te atreves a acercarte"],
23: ["El Espejo", "El que refleja a los demás sin revelarse a sí mismo"],
24: ["El Salvador Delicado", "El que te sana lo justo para que lo necesites para siempre"],
25: ["El Sanador Destrozado", "El que intenta sanar a otros para no tener que sanarse a sí mismo"],
26: ["El Oyente Cuidadoso", "El que lo escucha todo, pero no revela nada"],
27: ["El Imán Pasivo", "El que atrae el poder sin moverse"],
28: ["El Anhelante Silencioso", "El que lo quiere todo… pero nunca lo dice"],
29: ["El Depredador Empático", "El que siente tu dolor… para usarlo después"],
30: ["La Máscara de Agua", "La que se convierte en lo que necesitas y fluye alrededor del poder"],
31: ["El Arquitecto Silencioso", "El que construye sistemas, no estatuas"],
32: ["El Loco Sagrado", "El que usa la locura para decir lo que otros temen"],
33: ["El Monje de Piedra", "El inquebrantable que habla negándose a reaccionar"],
34: ["El Trono Vacío", "Dejar que otros se sienten donde tú gobiernas en silencio"],
35: ["La Corona del Oyente", "La autoridad que se gana escuchando más hondo"],
36: ["El Fantasma de la Red", "Poder sin presencia, influencia sin identidad"],
37: ["El Titiritero", "El que mueve a los demás sin moverse nunca él mismo"],
38: ["El Guardián del Ritual", "Preservar el poder mediante la repetición sagrada"],
39: ["El Farsante Noble", "El que actúa con virtud para ocultar sus verdaderas intenciones"],
40: ["La Máscara del Sanador", "El que cura a otros para escapar de su propio dolor"],
41: ["La Araña Generosa", "La que da para atar, no para liberar"],
42: ["El Envenenador Piadoso", "El que usa la moral para controlar a los demás"],
43: ["El Payaso Desarmante", "El que bromea para ocultar su poder y desdibujar la amenaza"],
44: ["El Eco", "El que se gana la confianza reflejando palabras y valores"],
45: ["El Vacío", "El que gana poder sin revelar nada y prometiéndolo todo"],
46: ["El Confesor", "El que gana poder revelando primero sus heridas"],
47: ["El Coleccionista Emocional", "El que guarda los secretos de todos, pero los gasta con estrategia"],
48: ["El Interrogador Cortés", "El que pregunta con suavidad, pero cava hondo"],
49: ["La Sanguijuela Benevolente", "La que da en público, pero se alimenta en silencio"],
50: ["El Líder Tácito", "El que manda sin títulos, sin exigencias y sin reflectores"],
51: ["El Agitador Pacífico", "El que altera sin gritar y mueve piedras con una sonrisa"],
52: ["El Enemigo Agradecido", "El que sonríe mientras te deshace, dándote las gracias"],
53: ["El Idiota Sabio", "El que finge no saber… mientras sabe demasiado"],
54: ["El Rebelde Sonriente", "El que desafía al sistema sin levantar la voz"],
55: ["El Espejo de la Locura", "El que le devuelve al poder el reflejo de su propia locura"],
56: ["El Poeta Asesino", "El que mata con metáforas y reescribe la historia sin sangre"],
57: ["El Fuego Complaciente", "El que obedece en la superficie, pero arde por dentro"],
58: ["El Embaucador Cultural", "El que usa la tradición para torcer el poder desde adentro"],
59: ["El Mártir Enmascarado", "El que sufre a la vista de todos para que otros cuestionen"],
60: ["El Sembrador de Dudas", "El que susurra una pregunta imposible de olvidar"],
61: ["La Semilla que Muere", "La que cae para que otros puedan crecer"],
62: ["El Espejo Roto", "El que refleja la verdad rompiéndose primero"],
63: ["El Maestro Silencioso", "El que enseña sin escenario"],
64: ["El General Apacible", "El que manda sin gritar"],
65: ["El Guardián sin Título", "El que protege sin recibir reconocimiento"],
66: ["El Rey No Escrito", "El que manda sin corona y sin reconocimiento"],
67: ["La Madre Invisible", "La que nutre naciones sin recibir reconocimiento"],
68: ["El Jardinero Cultural", "El que siembra identidad para generaciones que nunca conocerá"],
69: ["El Recolector de Semillas", "El que reúne ideas y personas para un futuro que aún no llegó"],
70: ["El Escriba del Legado", "El que registra no por la fama, sino para siempre"],
71: ["El Engañador Humilde", "El que baja la cabeza para aumentar su control"],
72: ["El Vencedor Marcado", "El que se gana la lealtad por haber sobrevivido, no por ser perfecto"],
73: ["El Espejo Moral", "El que hace que los demás se juzguen a sí mismos en su presencia"],
74: ["El Siervo Eterno", "El que se eleva arrodillándose sin quejarse"],
75: ["El Paria Honorable", "El que se queda solo porque se negó a inclinarse"],
76: ["El Rompedor de Espejos", "El que se atreve a romper las ilusiones con las que viven los demás"],
77: ["El Sin Forma", "La forma final: más allá de todo rostro, papel o título"]
});

// Placa de la máscara: dibujo + número + nombre + lema
const MK = n => `<div class='mk mk-${n}'><div class='mk-art'><svg viewBox='0 0 160 120' role='img' aria-label='${INFO[n][0]}'>${ART[n].replace(/\n/g, "")}</svg></div>` +
  `<div class='mk-tx'><span class='mk-n'>Máscara ${ROM(n)}</span><strong class='mk-nom'>${INFO[n][0]}</strong><em class='mk-lema'>${INFO[n][1]}</em></div></div>`;

window.MASK = { MK, INFO };
})();
