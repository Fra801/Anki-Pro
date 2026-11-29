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

// Placa de la máscara: dibujo + número + nombre + lema
const MK = n => `<div class='mk mk-${n}'><div class='mk-art'><svg viewBox='0 0 160 120' role='img' aria-label='${INFO[n][0]}'>${ART[n].replace(/\n/g, "")}</svg></div>` +
  `<div class='mk-tx'><span class='mk-n'>Máscara ${ROM(n)}</span><strong class='mk-nom'>${INFO[n][0]}</strong><em class='mk-lema'>${INFO[n][1]}</em></div></div>`;

window.MASK = { MK, INFO };
})();
