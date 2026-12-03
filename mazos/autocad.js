/* Ayudantes para los mazos de AutoCAD (tema "autocad").
   CAD(nombre, ruta, comando, dibujo, entrada) arma la “pantalla” de la respuesta:
   título con el comando, ruta en la cinta de opciones, un área de dibujo oscura con rejilla
   (como el espacio modelo) y la línea de comandos.
   Las primitivas dibujan sobre un lienzo de 220 × 110 con colores de AutoCAD (índice ACI).
   Todo el HTML va con comillas simples (las tarjetas no admiten comillas dobles). */
(function () {
const COL = { y: "#f2d64b", c: "#4fd1e3", v: "#62d26f", r: "#ff5a5a", m: "#e26ee2", w: "#e9eef3", g: "#6f7f91", b: "#6b9bff", o: "#ff9f43" };
const st = (c, dash) => `stroke='${COL[c] || c}'` + (c === "g" || dash ? ` stroke-dasharray='${dash || "4 3"}'` : "");

// Primitivas
const L = (x1, y1, x2, y2, c = "y", d) => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' ${st(c, d)}/>`;
const P = (pts, c = "y", z, d) => `<${z ? "polygon" : "polyline"} points='${pts}' ${st(c, d)}/>`;
const R = (x, y, w, h, c = "y", d) => `<rect x='${x}' y='${y}' width='${w}' height='${h}' ${st(c, d)}/>`;
const C = (x, y, r, c = "y", d) => `<circle cx='${x}' cy='${y}' r='${r}' ${st(c, d)}/>`;
const E = (x, y, rx, ry, c = "y", d) => `<ellipse cx='${x}' cy='${y}' rx='${rx}' ry='${ry}' ${st(c, d)}/>`;
const D = (d, c = "y", da) => `<path d='${d}' ${st(c, da)}/>`;
const T = (x, y, t, c = "w", s = 9, a = "middle", rot) => `<text x='${x}' y='${y}' fill='${COL[c] || c}' font-size='${s}' text-anchor='${a}'${rot != null ? ` transform='rotate(${rot} ${x} ${y})'` : ""}>${t}</text>`;
// Relleno: sombreado (h, h2 más grande), degradado (gr) o color translúcido
const F = (pts, fill = "h", c = "w") => {
  const pat = ["h", "h2", "gr"].includes(fill);
  return `<polygon points='${pts}' fill='${pat ? `url(#cad-${fill})` : (COL[fill] || fill)}'${pat ? "" : " fill-opacity='.22'"} ${st(c)}/>`;
};
// Marcas: punto designado (refentidad), pinzamiento azul, cursor en cruz, flecha de movimiento
const X = (x, y, c = "v") => `<rect x='${x - 3.5}' y='${y - 3.5}' width='7' height='7' ${st(c)} stroke-width='1.3'/>`;
const G = (x, y) => `<rect x='${x - 3}' y='${y - 3}' width='6' height='6' fill='#3c7dd9' stroke='#bcd4ff' stroke-width='.8'/>`;
const K = (x, y) => `<g stroke='#e9eef3' stroke-width='1'><line x1='${x - 13}' y1='${y}' x2='${x + 13}' y2='${y}'/><line x1='${x}' y1='${y - 13}' x2='${x}' y2='${y + 13}'/><rect x='${x - 3}' y='${y - 3}' width='6' height='6'/></g>`;
const M = (x1, y1, x2, y2, c = "w") => `<line x1='${x1}' y1='${y1}' x2='${x2}' y2='${y2}' ${st(c)} stroke-width='1' stroke-dasharray='3 2' marker-end='url(#cad-ar)'/>`;
const dot = (x, y, c = "y", r = 2.2) => `<circle cx='${x}' cy='${y}' r='${r}' fill='${COL[c] || c}' stroke='none'/>`;
// Cota horizontal: extremos x1–x2, objeto en y0, línea de cota en y
const Dh = (x1, x2, y0, y, lab, c = "v") => L(x1, y0, x1, y + (y < y0 ? -3 : 3), c) + L(x2, y0, x2, y + (y < y0 ? -3 : 3), c) + L(x1 - 3, y, x2 + 3, y, c) +
  L(x1 - 2.5, y + 2.5, x1 + 2.5, y - 2.5, c) + L(x2 - 2.5, y + 2.5, x2 + 2.5, y - 2.5, c) + T((x1 + x2) / 2, y - 3, lab, c, 8.5);
// Cota vertical: extremos y1–y2, objeto en x0, línea de cota en x
const Dv = (y1, y2, x0, x, lab, c = "v") => L(x0, y1, x + (x > x0 ? 3 : -3), y1, c) + L(x0, y2, x + (x > x0 ? 3 : -3), y2, c) + L(x, y1 - 3, x, y2 + 3, c) +
  L(x - 2.5, y1 + 2.5, x + 2.5, y1 - 2.5, c) + L(x - 2.5, y2 + 2.5, x + 2.5, y2 - 2.5, c) + T(x - 4, (y1 + y2) / 2, lab, c, 8.5, "middle", -90);
// Cartel de información (como la información de herramientas de Medir)
const Tip = (x, y, t, c = "v") => `<rect x='${x}' y='${y}' width='${t.length * 5.4 + 10}' height='15' rx='2' fill='#2c3542' ${st(c)} stroke-width='1'/>` + T(x + 5, y + 10.5, t, c, 8.5, "start");
// Nube de revisión alrededor de un rectángulo
const nube = (x, y, w, h, c = "r", s = 14) => {
  let d = `M${x} ${y}`; const r = s * .62;
  const tramo = (dx, dy, n) => { for (let i = 0; i < n; i++) d += ` a${r} ${r} 0 0 1 ${dx / n} ${dy / n}`; };
  tramo(w, 0, Math.round(w / s)); tramo(0, h, Math.round(h / s)); tramo(-w, 0, Math.round(w / s)); tramo(0, -h, Math.round(h / s));
  return D(d, c);
};
// Rectángulo girado (para muebles): centro, ancho, alto, ángulo
const Rr = (cx, cy, w, h, a, c = "y", d) => `<rect x='${cx - w / 2}' y='${cy - h / 2}' width='${w}' height='${h}' transform='rotate(${a} ${cx} ${cy})' ${st(c, d)}/>`;
// Silla vista en planta
const silla = (cx, cy, a = 0, c = "c") => `<g transform='rotate(${a} ${cx} ${cy})'>${R(cx - 6, cy - 6, 12, 11, c)}${L(cx - 6, cy - 8, cx + 6, cy - 8, c)}</g>`;
// Candado
const candado = (x, y, c = "o") => `<g ${st(c)} fill='none' stroke-width='1.4'><rect x='${x}' y='${y}' width='12' height='9' rx='1.5'/><path d='M${x + 2.5} ${y}v-3a3.5 3.5 0 0 1 7 0v3'/></g>`;

const DEFS = "<defs><marker id='cad-ar' viewBox='0 0 8 8' refX='7' refY='4' markerWidth='6' markerHeight='6' orient='auto'><path d='M0 0L8 4L0 8Z' fill='#e9eef3'/></marker>" +
  "<pattern id='cad-h' width='8' height='8' patternUnits='userSpaceOnUse'><path d='M0 0H8M0 0V8' stroke='#4fd1e3' stroke-width='.7' opacity='.8'/></pattern>" +
  "<pattern id='cad-h2' width='16' height='16' patternUnits='userSpaceOnUse'><path d='M0 0H16M0 0V16' stroke='#4fd1e3' stroke-width='.8' opacity='.8'/></pattern>" +
  "<linearGradient id='cad-gr' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#9fe6f5'/><stop offset='1' stop-color='#1f5fbf'/></linearGradient></defs>";
const svg = body => `<svg viewBox='0 0 220 110' xmlns='http://www.w3.org/2000/svg'>${DEFS}<g fill='none' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round' font-family='Consolas,Menlo,monospace'>${body}</g></svg>`;

// Pantalla completa de la respuesta
const CAD = (nombre, ruta, cmd, dib, entrada) => {
  const partes = ["Inicio", ...ruta.split("›").map(s => s.trim())];
  const rb = partes.map((p, i) => `<span${i === partes.length - 1 ? " class='on'" : ""}>${p}</span>`).join("<i>›</i>");
  return `<div class='cad'><div class='cad-tt'><b>${nombre}</b>${cmd ? `<code>${cmd}</code>` : ""}</div>` +
    `<div class='cad-rb'>${rb}</div>` +
    `<div class='cad-vp'>${svg(dib)}</div>` +
    `<div class='cad-cl'><span>Comando:</span> ${cmd || "—"}${entrada ? `<br><span>›</span> ${entrada}` : ""}<i></i></div></div>`;
};
// Tabla comparativa para distinciones
const tabla = (h, filas) => "<table class='cad-cmp'><tr>" + h.map(x => `<th>${x}</th>`).join("") + "</tr>" +
  filas.map(f => "<tr>" + f.map(x => `<td>${x}</td>`).join("") + "</tr>").join("") + "</table>";

window.ACAD = { CAD, tabla, L, P, R, C, E, D, T, F, X, G, K, M, dot, Dh, Dv, Tip, nube, Rr, silla, candado, COL };
})();
