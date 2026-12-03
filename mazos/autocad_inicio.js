/* AutoCAD — Ficha Inicio de la cinta de opciones. Casos prácticos: la respuesta es el comando,
   con su ruta en la cinta, el nombre global (con guion bajo funciona en cualquier idioma) y un dibujo. */
(function () {
const { CAD, tabla, L, P, R, C, E, D, T, F, X, G, K, M, dot, Dh, Dv, Tip, nube, Rr, silla, candado } = window.ACAD;
const T1 = "1 · Dibujo", T2 = "2 · Modificar", T3 = "3 · Anotación", T4 = "4 · Capas", T5 = "5 · Bloque",
      T6 = "6 · Propiedades", T7 = "7 · Grupos", T8 = "8 · Utilidades", T9 = "9 · Portapapeles", T10 = "10 · Distinciones";
const Q = "¿Qué comando usás?";

// Dibujos que se arman con cálculos
const hex = [0, 60, 120, 180, 240, 300].map(a => [110 + 40 * Math.cos(a * Math.PI / 180), 55 + 40 * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(",")).join(" ");
const helice = (() => { const p = []; for (let t = 0; t <= 6 * Math.PI; t += .2) p.push(`${(110 + 48 * Math.cos(t)).toFixed(1)},${(98 - t * 4.2 + 10 * Math.sin(t)).toFixed(1)}`); return P(p.join(" "), "c"); })();
const polar = (() => { let s = C(110, 55, 20, "w") + C(110, 55, 2, "g"); for (let i = 0; i < 8; i++) { const a = i * 45, r = a * Math.PI / 180; s += silla(110 + 33 * Math.cos(r), 55 + 33 * Math.sin(r), a + 90, i ? "c" : "y"); } return s; })();
const camino = (() => { let s = D("M10 85 C60 85 70 25 115 25 S170 80 210 60", "w"); [[14, 85], [45, 80], [72, 57], [95, 32], [126, 27], [150, 45], [172, 66], [205, 62]].forEach(([x, y], i) => s += C(x, y, 4, i ? "c" : "y") + dot(x, y, i ? "c" : "y", 1.4)); return s; })();
const grilla = (() => { let s = ""; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) s += R(40 + i * 45, 18 + j * 30, 10, 10, i + j ? "c" : "y") + L(45 + i * 45, 23 + j * 30, 45 + i * 45, 23 + j * 30, "c"); return s + Dh(45, 90, 88, 100, "5.00"); })();
const mesaSillas = (dx = 0, c = "c") => R(85 + dx, 38, 50, 34, c) + silla(98 + dx, 30, 0, c) + silla(122 + dx, 30, 0, c) + silla(98 + dx, 80, 180, c) + silla(122 + dx, 80, 180, c);

(window.DECKS = window.DECKS || []).push({
id: "acad_inicio", idp: "ai:", kind: "temas", theme: "autocad",
title: "AutoCAD · Ficha Inicio",
sub: "Todos los comandos de la cinta Inicio · Casos prácticos",
head: "AutoCAD · Inicio",
build(add){
// ───────────── 1 · DIBUJO ─────────────
add(T1,"Caso","Tenés que dibujar el eje de una calle: un tramo recto de 50 m y otro que dobla a 30°, y querés poder borrar cada tramo por separado. "+Q,
CAD("Línea","Dibujo › Línea","_LINE",L(30,82,120,82)+L(120,82,178,48)+X(30,82)+X(120,82)+K(178,48)+T(75,76,"@50&lt;0","y",8)+T(142,58,"@30&lt;30","y",8,"middle",-30),"clic · @50&lt;0 ↵ · @30&lt;30 ↵ · Esc"),
"Cada tramo de Línea es un objeto independiente. Las longitudes se escriben con coordenadas polares relativas (@distancia&lt;ángulo) o se teclea la distancia apuntando con Orto o Polar. La opción C cierra la figura y Esc termina el comando.");
add(T1,"Caso","Querés dibujar el contorno de un terreno irregular como un único objeto, para después medir su área con un solo clic. "+Q,
CAD("Polilínea","Dibujo › Polilínea","_PLINE",P("30,88 66,24 142,18 194,56 160,94","c",true)+G(30,88)+G(66,24)+G(142,18)+G(194,56)+G(160,94)+T(112,62,"1 objeto","c",9),"clic en cada vértice · C ↵ (Cerrar)"),
"La polilínea guarda todos los segmentos rectos y curvos en un solo objeto. Con la opción Cerrar queda una figura cerrada, ideal para medir áreas, desfasar todo el contorno o sombrear. Las opciones Arco y Grosor permiten tramos curvos y líneas con espesor.");
add(T1,"Caso","Tenés que dibujar una columna circular de 30 cm de diámetro con centro en la intersección de dos ejes. "+Q,
CAD("Círculo · Centro, diámetro","Dibujo › Círculo › Centro, diámetro","_CIRCLE",L(110,4,110,106,"m","10 3 2 3")+L(20,55,200,55,"m","10 3 2 3")+C(110,55,24)+L(86,55,134,55,"c")+X(110,55)+T(110,26,"Ø 0.30","c",9),"clic en el centro · D ↵ · 0.30 ↵"),
"El botón Círculo tiene un desplegable con seis formas de dibujarlo. Con Centro, diámetro se marca el centro y se escribe el diámetro. La opción por defecto pide el radio, que sería 0,15.");
add(T1,"Caso","Necesitás un círculo de radio 1 m que toque, sin cruzarlas, dos paredes que forman una esquina. "+Q,
CAD("Círculo · Tan, tan, radio","Dibujo › Círculo › Tan, tan, radio","_CIRCLE",L(30,96,200,96,"w")+L(30,96,30,8,"w")+C(64,62,34)+X(64,96)+X(30,62)+L(64,62,88,38,"c")+T(92,36,"R 1.00","c",9,"start"),"Ttr ↵ · tocar una pared · tocar la otra · 1 ↵"),
"Tan, tan, radio pide los dos objetos a los que el círculo tiene que ser tangente y después el radio. AutoCAD calcula solo la posición del centro. Sirve para redondeos y para encajar elementos entre bordes.");
add(T1,"Caso","Relevaste tres puntos del borde de un cantero circular y querés dibujar el círculo que pasa exactamente por ellos. "+Q,
CAD("Círculo · 3 puntos","Dibujo › Círculo › 3 puntos","_CIRCLE",C(110,55,36)+X(74,55)+X(133,27)+X(128,86)+T(62,52,"1","v",8)+T(140,22,"2","v",8)+T(137,96,"3","v",8)+C(110,55,1.5,"g"),"3P ↵ · clic en los tres puntos"),
"Con 3 puntos el círculo queda definido por tres puntos de su borde, sin conocer el centro ni el radio. La opción 2 puntos, en cambio, usa los extremos de un diámetro.");
add(T1,"Caso","Tenés que dibujar el barrido de apertura de una puerta de 0,80 m: un cuarto de circunferencia con centro en la bisagra. "+Q,
CAD("Arco","Dibujo › Arco › Centro, inicio, ángulo","_ARC",L(10,92,70,92,"w")+L(150,92,210,92,"w")+L(70,92,70,12,"c")+D("M70 12 A80 80 0 0 1 150 92")+X(70,92)+T(124,40,"90°","y",9),"C ↵ · bisagra · punto de inicio · A ↵ · 90 ↵"),
"El desplegable de Arco ofrece once combinaciones (3 puntos; inicio, centro, fin; centro, inicio, ángulo, etc.). Para puertas conviene marcar el centro en la bisagra y dar el ángulo. Los ángulos positivos van en sentido antihorario.");
add(T1,"Caso","Tenés que dibujar el contorno exterior de una casa de 10 m × 8 m de una sola vez, como un único objeto cerrado. "+Q,
CAD("Rectángulo","Dibujo › Rectángulo","_RECTANG",R(50,22,120,70)+X(50,92)+K(170,22)+Dh(50,170,22,12,"10.00")+Dv(22,92,170,184,"8.00"),"clic · D ↵ · 10 ↵ · 8 ↵ · clic"),
"Rectángulo crea una polilínea cerrada de cuatro lados. La opción Dimensiones pide largo y ancho; también se puede escribir la esquina opuesta como @10,8. Tiene opciones para empalmar o achaflanar las esquinas al dibujarlo.");
add(T1,"Caso","Una fuente ornamental tiene forma de hexágono regular inscrito en un círculo de 2 m de radio. "+Q,
CAD("Polígono","Dibujo › Polígono","_POLYGON",C(110,55,40,"g")+P(hex,"y",true)+L(110,55,150,55,"c")+X(110,55)+T(130,51,"R 2","c",8),"6 ↵ · centro · I ↵ (Inscrito) · 2 ↵"),
"Polígono dibuja figuras regulares de 3 a 1024 lados. Pide la cantidad de lados, el centro y si el polígono va inscrito en el círculo (vértices sobre él) o circunscrito (lados tangentes). También se puede definir por la longitud de un lado con la opción Lado.");
add(T1,"Caso","Tenés que dibujar una mesa ovalada de 2,00 × 1,10 m. "+Q,
CAD("Elipse","Dibujo › Elipse › Centro","_ELLIPSE",E(110,55,74,40)+L(36,55,184,55,"g")+L(110,15,110,95,"g")+X(110,55)+X(184,55)+X(110,15)+T(150,50,"1.00","c",8)+T(118,34,"0.55","c",8,"start"),"C ↵ · centro · 1 ↵ · 0.55 ↵"),
"Elipse se define por un centro y las mitades de sus dos ejes (semiejes), o por los extremos de un eje y la mitad del otro. El mismo desplegable tiene Arco elíptico para dibujar sólo una parte.");
add(T1,"Caso","Querés rellenar el piso del baño con un patrón de cerámicos. "+Q,
CAD("Sombreado","Dibujo › Sombreado","_HATCH",F("50,18 170,18 170,92 50,92","h","w")+K(110,55)+T(110,104,"patrón NET","c",8),"clic dentro del área cerrada · ↵"),
"Al iniciar Sombreado aparece una ficha contextual para elegir patrón, escala, ángulo y color. Se hace clic dentro de un área cerrada (o se eligen los objetos del contorno). Si el contorno tiene huecos, AutoCAD avisa que no encuentra un área cerrada.");
add(T1,"Caso","En una lámina de presentación querés rellenar el espejo de agua de una pileta con un color que pase de celeste a azul. "+Q,
CAD("Degradado","Dibujo › Sombreado (desplegable) › Degradado","_GRADIENT",F("40,24 180,24 180,86 40,86","gr","w")+K(150,60),"elegir colores · clic dentro del área"),
"Degradado funciona como Sombreado pero rellena con una transición entre uno o dos colores. En la ficha contextual se eligen los colores, la forma del degradado y el ángulo.");
add(T1,"Caso","El living está formado por muchas líneas sueltas que se cruzan, y necesitás una polilínea cerrada de su perímetro haciendo clic adentro, sin redibujarlo. "+Q,
CAD("Contorno","Dibujo › Sombreado (desplegable) › Contorno","_BOUNDARY",L(30,22,195,22,"g")+L(40,10,40,102,"g")+L(30,90,195,90,"g")+L(182,10,182,102,"g")+`<g stroke-width='3'>${P("40,22 182,22 182,90 40,90","c",true)}</g>`+K(110,56),"Designar punto interno · clic · ↵"),
"Contorno detecta el área cerrada que rodea al punto marcado y crea una polilínea (o una región) nueva sobre su borde. Las líneas originales quedan intactas. Es útil para medir superficies o desfasar perímetros armados con líneas sueltas.");
add(T1,"Caso","Tenés que dibujar el borde curvo e irregular de un arroyo pasando por puntos relevados. "+Q,
CAD("Spline","Dibujo › Spline ajuste","_SPLINE",D("M15 80 C50 20 80 100 115 50 S175 20 205 62","c")+X(15,80)+X(60,57)+X(115,50)+X(160,33)+X(205,62),"clic en cada punto · ↵"),
"Spline dibuja una curva suave. Con Spline ajuste la curva pasa por los puntos marcados; con Spline CV, los puntos son vértices de control que la atraen sin tocarla. Se usa para curvas de nivel, cursos de agua y formas orgánicas.");
add(T1,"Caso","Querés trazar una línea auxiliar infinita a 45°, sin extremos, para alinear elementos de la fachada. "+Q,
CAD("Línea de construcción","Dibujo (panel expandido) › Línea de construcción","_XLINE",L(0,108,108,0,"m")+L(70,108,178,0,"m")+X(54,54)+X(124,54)+T(200,20,"∞","m",14),"A ↵ (Ang) · 45 ↵ · clic en cada punto"),
"La línea de construcción no tiene principio ni fin, por eso no altera los límites del dibujo. Tiene opciones Hor, Ver, Ang, Bisectriz y Desfase. Conviene ponerla en una capa propia para ocultarla al imprimir.");
add(T1,"Caso","Necesitás una línea auxiliar que empiece en un punto y se extienda al infinito sólo hacia un lado. "+Q,
CAD("Rayo","Dibujo (panel expandido) › Rayo","_RAY",X(40,82)+L(40,82,220,12,"m")+T(36,98,"inicio","v",8)+T(205,34,"∞","m",14),"punto inicial · punto de paso · ↵"),
"El rayo tiene un punto de inicio y se prolonga sin fin en la dirección del segundo punto. La línea de construcción, en cambio, es infinita en ambos sentidos.");
add(T1,"Caso","Querés marcar los lugares donde irán los pilotes, sin dibujar ninguna figura, sólo una marca en cada sitio. "+Q,
CAD("Punto múltiple","Dibujo (panel expandido) › Punto múltiple","_POINT",[[50,30],[110,30],[170,30],[50,80],[110,80],[170,80]].map(([x,y]) => C(x,y,5)+L(x-7,y,x+7,y)+L(x,y-7,x,y+7)).join("")+R(40,20,140,70,"g"),"clic en cada lugar · Esc"),
"Los puntos son objetos sin tamaño; por defecto casi no se ven. Su forma y tamaño se eligen en Estilo de punto (_PTYPE), en el panel Utilidades expandido. Se les puede apuntar con la referencia a objetos Punto.");
add(T1,"Caso","Una medianera de 12 m tiene que llevar columnas en 5 lugares, de modo que quede dividida en 6 tramos iguales. "+Q,
CAD("Dividir","Dibujo (panel expandido) › Dividir","_DIVIDE",L(20,60,200,60,"w")+[50,80,110,140,170].map(x => L(x-5,55,x+5,65)+L(x-5,65,x+5,55)).join("")+T(35,52,"1/6","y",8)+T(185,52,"6/6","y",8),"elegir la línea · 6 ↵"),
"Dividir pone puntos (o un bloque) que parten el objeto en la cantidad de partes iguales indicada; no lo corta. Para ver las marcas hay que elegir un estilo de punto visible.");
add(T1,"Caso","Sobre el cordón de una vereda tenés que marcar el lugar de un árbol cada 6 m, empezando desde un extremo. "+Q,
CAD("Graduar","Dibujo (panel expandido) › Graduar","_MEASURE",L(20,60,200,60,"w")+[56,92,128,164,200].map(x => L(x-5,55,x+5,65)+L(x-5,65,x+5,55)).join("")+Dh(20,56,60,78,"6.00"),"elegir la línea cerca del extremo · 6 ↵"),
"Graduar coloca marcas cada cierta distancia, empezando por el extremo más cercano al punto donde se eligió el objeto. El último tramo puede quedar más corto. Admite poner un bloque en lugar de puntos.");
add(T1,"Caso","Querés convertir el contorno cerrado de una losa en un objeto con superficie, para restarle los huecos y calcular el área neta. "+Q,
CAD("Región","Dibujo (panel expandido) › Región","_REGION",`<path d='M40 20H180V90H40Z M90 42H130V68H90Z' fill='#4fd1e3' fill-opacity='.22' fill-rule='evenodd' stroke='#4fd1e3'/>`+T(110,104,"región − hueco","c",8),"designar los contornos cerrados · ↵"),
"Región transforma objetos cerrados en superficies planas. Con las regiones se pueden hacer operaciones booleanas (unión, diferencia, intersección) y consultar el área y otras propiedades.");
add(T1,"Caso","Una cota quedó encima de un sombreado y no se lee. Querés tapar con un área la parte del sombreado que queda detrás del texto. "+Q,
CAD("Cobertura","Dibujo (panel expandido) › Cobertura","_WIPEOUT",F("30,15 190,15 190,95 30,95","h","w")+`<rect x='78' y='42' width='64' height='24' fill='#212830' stroke='#6f7f91' stroke-dasharray='3 2'/>`+T(110,58,"3.50","v",11),"clic en los vértices · ↵ · traer el texto al frente"),
"La cobertura es un área que oculta lo que está debajo con el color de fondo. Su marco puede ocultarse para imprimir. El orden de los objetos importa: el texto tiene que quedar por encima.");
add(T1,"Caso","Te marcaron un cambio y querés señalar en el plano la zona modificada con una nube, para que se vea en la revisión. "+Q,
CAD("Nube de revisión","Dibujo (panel expandido) › Nube de revisión","_REVCLOUD",R(80,40,60,30,"w")+L(80,55,140,55,"w")+nube(62,24,96,62)+T(176,22,"Δ1","r",11),"Rectangular · dos esquinas"),
"La nube de revisión es una polilínea de arcos. Puede trazarse rectangular, poligonal o a mano alzada, o convertir en nube un objeto existente. Es la forma habitual de marcar cambios entre versiones del plano.");
add(T1,"Caso","Tenés que dibujar un anillo relleno, como la sección de un caño, dando el diámetro interior y el exterior. "+Q,
CAD("Arandela","Dibujo (panel expandido) › Arandela","_DONUT",`<circle cx='110' cy='55' r='28' stroke='#f2d64b' stroke-width='14' fill='none'/>`+C(110,55,1.5,"g")+T(110,105,"Ø int. · Ø ext.","y",8),"0.20 ↵ · 0.40 ↵ · clic en el centro"),
"Arandela pide el diámetro interior y el exterior y luego se coloca con clics. Con diámetro interior 0 se obtiene un punto o círculo relleno, útil para marcar uniones.");
add(T1,"Caso","Para un modelo 3D necesitás la trayectoria en espiral de una escalera caracol. "+Q,
CAD("Hélice","Dibujo (panel expandido) › Hélice","_HELIX",helice+E(110,98,48,10,"g")+X(110,98),"centro · radio base · radio superior · altura"),
"Hélice pide el centro, el radio de la base, el de arriba, la altura y la cantidad de vueltas. Suele usarse como trayectoria para barrer un perfil en 3D, como un resorte o el pasamanos de una escalera caracol.");
add(T1,"Caso","Querés trazar el recorrido de un desagüe con pendiente, donde cada vértice tiene una altura (Z) distinta. "+Q,
CAD("Polilínea 3D","Dibujo (panel expandido) › Polilínea 3D","_3DPOLY",L(20,98,200,98,"g")+P("30,80 80,52 140,64 190,30","c")+[[30,80],[80,52],[140,64],[190,30]].map(([x,y]) => L(x,y,x,98,"g")+G(x,y)).join("")+T(80,46,"z 1.20","c",8)+T(190,24,"z 2.00","c",8),"x,y,z ↵ en cada vértice"),
"La polilínea 3D admite coordenadas X, Y y Z distintas en cada vértice, pero sólo tramos rectos (no arcos ni grosor). La polilínea común es plana: todos sus vértices quedan a la misma altura.");

// ───────────── 2 · MODIFICAR ─────────────
add(T2,"Caso","Dibujaste una mesa en el living, pero quedó 1,50 m más a la izquierda de donde va. "+Q,
CAD("Desplazar","Modificar › Desplazar","_MOVE",R(30,35,50,34,"g")+R(130,35,50,34)+M(55,52,150,52)+X(55,52)+T(102,46,"1.50","w",8),"elegir · ↵ · punto base · @1.50,0 ↵"),
"Desplazar mueve los objetos sin copiarlos. Se elige un punto base y el destino, o se escribe la distancia. Con Orto activado el movimiento queda horizontal o vertical.");
add(T2,"Caso","Dibujaste una ventana y tenés que ponerla igual en 5 lugares distintos de la fachada. "+Q,
CAD("Copiar","Modificar › Copiar","_COPY",R(14,40,24,30)+L(26,40,26,70)+[56,98,140,182].map(x => R(x,40,24,30,"c")+L(x+12,40,x+12,70,"c")).join("")+M(26,82,68,82)+X(26,70),"elegir · ↵ · punto base · clic en cada lugar · ↵"),
"Copiar deja el original y repite copias hasta que se presiona Enter. La opción Matriz dentro del comando reparte varias copias en línea con la misma separación.");
add(T2,"Caso","Insertaste una cama en el dormitorio, pero quedó mirando hacia el lado equivocado y tenés que girarla 90°. "+Q,
CAD("Girar","Modificar › Girar","_ROTATE",R(80,75,60,28,"g")+Rr(94,45,60,28,-90)+X(80,75)+D("M128 86 A50 50 0 0 0 96 28","w","3 2")+T(132,36,"90°","w",9,"start"),"elegir · ↵ · punto base · 90 ↵"),
"Girar rota los objetos alrededor del punto base. Los ángulos positivos giran en sentido antihorario y los negativos en sentido horario. La opción Copia gira una copia y deja el original.");
add(T2,"Caso","Un mueble está girado un ángulo que no conocés y tenés que dejarlo paralelo a una pared inclinada, tomando como referencia uno de sus bordes. ¿Qué comando y qué opción usás?",
CAD("Girar · opción Referencia","Modificar › Girar","_ROTATE",L(20,100,200,30,"w")+R(70,42,60,30,"g")+Rr(100,60,60,30,-21.3)+X(70,72)+T(176,22,"pared","w",8),"punto base · R ↵ · dos puntos del borde · ángulo de la pared"),
"Con la opción Referencia se indica el ángulo actual (marcando dos puntos del borde) y después el ángulo nuevo, que puede tomarse de la pared con dos clics. Así no hace falta conocer ninguno de los dos valores.");
add(T2,"Caso","Dos muros se cruzan y una línea sobresale más allá de la intersección. Querés cortar ese sobrante justo en el cruce. "+Q,
CAD("Recortar","Modificar › Recortar","_TRIM",L(20,55,150,55,"w")+L(150,55,200,55,"r","4 3")+L(150,10,150,100,"w")+K(176,55),"clic sobre el tramo que sobra"),
"En las versiones recientes Recortar usa por defecto el modo rápido: todos los objetos funcionan como bordes y basta tocar el tramo a quitar. Con Mayús presionada, el mismo comando alarga en vez de recortar.");
add(T2,"Caso","Un tabique quedó corto y no llega a tocar el muro de enfrente. Querés prolongarlo hasta ese muro. "+Q,
CAD("Alargar","Modificar › Recortar (desplegable) › Alargar","_EXTEND",L(170,8,170,102,"w")+L(30,55,120,55)+L(120,55,170,55,"c","4 3")+K(112,55)+M(124,66,164,66),"clic cerca del extremo a prolongar"),
"Alargar extiende la línea hasta el borde más próximo en la dirección del extremo tocado. Es el opuesto de Recortar, y con Mayús presionada cada uno hace lo del otro.");
add(T2,"Caso","La planta es simétrica: dibujaste la mitad izquierda y querés obtener la derecha reflejada a partir de un eje central. "+Q,
CAD("Simetría","Modificar › Simetría","_MIRROR",L(110,4,110,106,"m","10 3 2 3")+P("100,20 40,20 40,90 100,90 100,60 70,60")+P("120,20 180,20 180,90 120,90 120,60 150,60","c")+X(110,8)+X(110,102),"elegir · ↵ · dos puntos del eje · N ↵"),
"Simetría refleja los objetos respecto de un eje definido por dos puntos. Al final pregunta si borra los originales: se responde No para conservarlos. La variable MIRRTEXT controla si los textos también se reflejan.");
add(T2,"Caso","La mesada de la cocina tiene esquinas en ángulo recto y querés redondearlas con un radio de 5 cm. "+Q,
CAD("Empalme","Modificar › Empalme","_FILLET",L(30,90,140,90,"w")+L(170,60,170,10,"w")+P("140,90 170,90 170,60","g")+D("M140 90 A30 30 0 0 0 170 60")+T(150,66,"R 0.05","y",8,"end"),"R ↵ · 0.05 ↵ · elegir las dos líneas"),
"Empalme une dos objetos con un arco del radio indicado, recortando o alargando lo necesario. Con la opción Polilínea redondea todas las esquinas de una polilínea a la vez.");
add(T2,"Caso","Dos muros no llegan a encontrarse en la esquina y uno sobrepasa al otro. Querés dejar una esquina limpia con un solo comando. ¿Qué comando usás y con qué ajuste?",
CAD("Empalme con radio 0","Modificar › Empalme","_FILLET",L(30,85,140,85,"g")+L(170,15,170,105,"g")+P("30,85 170,85 170,15")+X(170,85),"R ↵ · 0 ↵ · elegir las dos líneas"),
"Con radio 0, Empalme no dibuja ningún arco: recorta o alarga las dos líneas hasta que se encuentran en esquina. Manteniendo Mayús al elegir la segunda línea se obtiene el mismo resultado sin cambiar el radio.");
add(T2,"Caso","Tenés que hacer la ochava de un terreno en esquina: cortar la esquina en diagonal, 3 m sobre cada lado. "+Q,
CAD("Chaflán","Modificar › Empalme (desplegable) › Chaflán","_CHAMFER",L(20,90,130,90,"w")+L(170,50,170,8,"w")+P("130,90 170,90 170,50","g")+L(130,90,170,50)+T(150,102,"3.00","y",8)+T(186,72,"3.00","y",8),"D ↵ · 3 ↵ · 3 ↵ · elegir las dos líneas"),
"Chaflán corta la esquina con una línea recta. Se define por dos distancias (opción Distancia) o por una distancia y un ángulo. Empalme, en cambio, redondea con un arco.");
add(T2,"Caso","Querés unir el extremo de una línea con el extremo de un arco mediante una curva suave y continua, sin quiebres. "+Q,
CAD("Fusionar curvas","Modificar › Empalme (desplegable) › Fusionar curvas","_BLEND",L(15,80,75,80,"w")+D("M150 30 A30 30 0 0 1 205 50","w")+D("M75 80 C115 80 115 30 150 30","y")+X(75,80)+X(150,30),"elegir el primer objeto · elegir el segundo"),
"Fusionar curvas crea una spline entre los extremos de dos objetos abiertos. La opción Continuidad elige entre tangente o suave (curvatura continua). Sirve para enlazar trazados viales o bordes curvos.");
add(T2,"Caso","Tenés que agrandar una habitación corriendo una pared 1 m hacia afuera, y que los muros perpendiculares se alarguen solos. "+Q,
CAD("Estirar","Modificar › Estirar","_STRETCH",P("30,25 130,25 130,85 30,85","g",true)+P("130,25 170,25 170,85 130,85")+L(30,25,130,25)+L(30,85,130,85)+L(30,25,30,85)+`<rect x='118' y='15' width='28' height='80' fill='#62d26f' fill-opacity='.12' stroke='#62d26f' stroke-dasharray='4 3'/>`+M(132,55,166,55),"ventana de captura de derecha a izquierda · ↵ · @1,0 ↵"),
"Estirar se usa con una ventana de captura (de derecha a izquierda, verde): los vértices que quedan dentro se mueven y los objetos cortados por la ventana se estiran. Lo que queda completamente dentro sólo se desplaza.");
add(T2,"Caso","Insertaste un logo que tiene la mitad del tamaño que necesitás en la carátula. "+Q,
CAD("Escala","Modificar › Escala","_SCALE",R(40,60,30,30,"g")+R(40,30,60,60)+X(40,90)+M(72,58,98,32)+T(140,62,"× 2","y",14),"elegir · ↵ · punto base · 2 ↵"),
"Escala agranda o reduce los objetos respecto del punto base, que queda fijo. Un factor mayor que 1 agranda y uno entre 0 y 1 reduce (0.5 es la mitad).");
add(T2,"Caso","Pegaste un plano escaneado y una pared que debería medir 5 m mide otra cosa en el dibujo. Querés llevarlo al tamaño real sin calcular el factor. ¿Qué comando y qué opción usás?",
CAD("Escala · opción Referencia","Modificar › Escala","_SCALE",L(30,80,110,80,"g")+L(30,60,190,60)+X(30,60)+X(190,60)+T(70,92,"3.27","g",8)+T(110,52,"5.00","y",9),"punto base · R ↵ · dos puntos de la pared · 5 ↵"),
"Con la opción Referencia se marcan los extremos de una medida conocida y se escribe cuánto debería medir. AutoCAD calcula el factor solo. Es la forma habitual de poner a escala imágenes o planos importados.");
add(T2,"Caso","Necesitás 12 columnas en una grilla de 4 columnas × 3 filas, separadas cada 5 m. ¿Qué es lo más rápido?",
CAD("Matriz rectangular","Modificar › Matriz › Matriz rectangular","_ARRAYRECT",grilla,"elegir · ↵ · columnas 4 · filas 3 · distancia 5"),
"La matriz rectangular repite objetos en filas y columnas. Al crearla aparece una ficha contextual para fijar cantidad y separación. Queda asociativa: después puede editarse como un conjunto.");
add(T2,"Caso","Tenés que ubicar 8 sillas repartidas en forma pareja alrededor de una mesa redonda. "+Q,
CAD("Matriz polar","Modificar › Matriz › Matriz polar","_ARRAYPOLAR",polar,"elegir la silla · ↵ · centro de la mesa · elementos 8"),
"La matriz polar reparte copias alrededor de un centro, en el ángulo total indicado (360° por defecto). Por defecto gira cada copia para que mire al centro.");
add(T2,"Caso","Querés distribuir postes de luz cada 25 m a lo largo de una calle curva. "+Q,
CAD("Matriz de camino","Modificar › Matriz › Matriz de camino","_ARRAYPATH",camino,"elegir el poste · ↵ · elegir la curva · distancia 25"),
"La matriz de camino reparte copias siguiendo una línea, polilínea, arco o spline. Puede usar una distancia fija entre elementos o dividir el recorrido en partes iguales, y alinear cada copia con el trazado.");
add(T2,"Caso","Querés eliminar del dibujo un mueble que ya no va. "+Q,
CAD("Borrar","Modificar › Borrar","_ERASE",R(70,30,80,50,"r","4 3")+L(70,30,150,80,"r")+L(150,30,70,80,"r")+K(150,30),"elegir · ↵   (o tecla Supr)"),
"Borrar elimina los objetos elegidos. También se puede seleccionar y presionar Supr. Si te equivocás, Deshacer (Ctrl+Z) o el comando OOPS recupera lo último borrado.");
add(T2,"Caso","Insertaste un bloque de inodoro y necesitás modificar sólo una de sus líneas, pero al tocarla se selecciona todo junto. "+Q,
CAD("Descomponer","Modificar › Descomponer","_EXPLODE",R(30,30,50,50,"c")+C(55,55,15,"c")+G(30,80)+M(90,55,126,55)+R(140,30,50,50)+C(165,55,15)+G(140,30)+G(190,30)+G(140,80)+G(190,80)+G(165,40),"elegir · ↵"),
"Descomponer separa un objeto compuesto en sus partes: un bloque en sus líneas, una polilínea en segmentos, una cota en líneas y textos. Las partes pierden el vínculo con la definición del bloque o con la cota.");
add(T2,"Caso","Ya tenés el contorno exterior de la casa y querés dibujar el muro con una copia paralela 0,20 m hacia adentro. "+Q,
CAD("Desfase","Modificar › Desfase","_OFFSET",R(30,15,160,80,"w")+R(42,27,136,56)+M(110,15,110,27)+T(122,24,"0.20","y",8,"start"),"0.20 ↵ · elegir el contorno · clic hacia adentro"),
"Desfase crea una copia paralela a la distancia indicada, del lado donde se hace clic. Sobre una polilínea o un círculo desfasa todo el contorno de una vez. Es el comando clave para dar espesor a los muros.");
add(T2,"Caso","Dibujaste el contorno de un terreno con líneas sueltas y querés unirlas en una única polilínea y darle grosor. "+Q,
CAD("Editar polilínea","Modificar (panel expandido) › Editar polilínea","_PEDIT",P("30,85 60,25 150,20 190,70","g")+`<g stroke-width='4'>${P("30,85 60,25 150,20 190,70","c")}</g>`+T(110,100,"J (Juntar) · G (Grosor)","c",8),"elegir · S ↵ (convertir) · J ↵ · elegir el resto · ↵"),
"Editar polilínea convierte líneas en polilínea y permite juntar tramos, cambiar el grosor, cerrar, abrir y editar vértices. Con la opción Múltiple trabaja sobre varios objetos a la vez.");
add(T2,"Caso","Querés mover los puntos de ajuste de una curva spline, agregarle puntos o cerrarla. "+Q,
CAD("Editar spline","Modificar (panel expandido) › Editar spline","_SPLINEDIT",P("20,85 60,15 130,95 200,30","g")+D("M20 85 C60 15 130 95 200 30","c")+G(20,85)+G(60,15)+G(130,95)+G(200,30),"elegir la spline · opción"),
"Editar spline cambia la forma de una spline: cerrar o abrir, editar los puntos de ajuste o los vértices de control, convertir en polilínea e invertir su dirección. También se edita con los pinzamientos.");
add(T2,"Caso","El sombreado de cerámicos del baño se ve con baldosas demasiado chicas y querés agrandarlas. "+Q,
CAD("Editar sombreado","Modificar (panel expandido) › Editar sombreado","_HATCHEDIT",F("20,25 95,25 95,85 20,85","h","w")+M(102,55,120,55)+F("125,25 200,25 200,85 125,85","h2","w")+T(162,100,"escala × 2","c",8),"elegir el sombreado · escala 2"),
"Editar sombreado cambia patrón, escala, ángulo y otras propiedades de un sombreado existente. También se abre con un clic sobre el sombreado, que muestra la ficha contextual, o desde la paleta Propiedades.");
add(T2,"Caso","Tenés que abrir el vano de una puerta de 0,90 m en una línea de muro, quitando el tramo entre dos puntos. "+Q,
CAD("Partir","Modificar (panel expandido) › Partir","_BREAK",L(20,55,85,55,"w")+L(85,55,135,55,"r","4 3")+L(135,55,200,55,"w")+X(85,55)+X(135,55)+Dh(85,135,55,40,"0.90"),"elegir · P ↵ (Primer punto) · punto 1 · punto 2"),
"Partir quita el tramo entre dos puntos de un objeto y lo deja en dos partes. En un círculo quita el arco en sentido antihorario del primer al segundo punto.");
add(T2,"Caso","Querés dividir una línea en dos objetos en un punto, sin quitarle ningún tramo, para poner cada mitad en una capa distinta. "+Q,
CAD("Partir en punto","Modificar (panel expandido) › Partir en punto","_BREAKATPOINT",L(20,55,110,55)+L(110,55,200,55,"c")+X(110,55)+T(65,46,"objeto 1","y",8)+T(155,46,"objeto 2","c",8),"elegir el objeto · clic en el punto"),
"Partir en punto corta el objeto en dos en un único punto, sin dejar un hueco. Antes se lograba con Partir indicando dos veces el mismo punto.");
add(T2,"Caso","Dos tramos de línea colineales quedaron como objetos separados y querés convertirlos en una sola línea. "+Q,
CAD("Juntar","Modificar (panel expandido) › Juntar","_JOIN",L(20,35,95,35,"g")+L(125,35,200,35,"g")+M(110,44,110,62)+L(20,75,200,75)+G(20,75)+G(110,75)+G(200,75),"elegir los objetos · ↵"),
"Juntar une líneas colineales, arcos del mismo círculo o tramos que se tocan en un solo objeto. Si se juntan objetos de tipos distintos que se tocan, el resultado es una polilínea o una spline.");
add(T2,"Caso","Dibujaste un mueble recto y tenés que acomodarlo contra una pared inclinada, moviéndolo y girándolo en un solo paso con pares de puntos. "+Q,
CAD("Alinear","Modificar (panel expandido) › Alinear","_ALIGN",L(20,100,200,40,"w")+R(40,15,60,22,"g")+Rr(140,50,60,22,-18.4)+X(40,37)+X(100,37)+M(42,42,108,66)+M(98,40,163,46)+T(36,48,"1","v",8)+T(104,30,"2","v",8),"elegir · ↵ · origen 1 · destino 1 · origen 2 · destino 2 · ↵"),
"Alinear desplaza y gira el objeto según uno, dos o tres pares de puntos de origen y destino. Con dos pares, al final pregunta si también escala el objeto para que coincidan las distancias.");
add(T2,"Caso","Una línea mide 3,85 m y tiene que medir exactamente 4 m, sin tener que dibujarla de nuevo. "+Q,
CAD("Longitud","Modificar (panel expandido) › Longitud","_LENGTHEN",L(25,55,180,55)+L(180,55,190,55,"c","3 2")+K(186,55)+T(100,46,"3.85 → 4.00","y",9),"T ↵ (Total) · 4 ↵ · clic cerca del extremo"),
"Longitud cambia el largo de líneas y arcos. Tiene opciones Incremento, Porcentaje, Total y Dinámica; el extremo que cambia es el más cercano al punto donde se toca el objeto.");
add(T2,"Caso","En una polilínea con tipo de línea de gas, el texto GAS aparece al revés. Querés invertir la dirección de sus vértices. "+Q,
CAD("Invertir","Modificar (panel expandido) › Invertir","_REVERSE",L(20,35,90,35,"g")+L(130,35,200,35,"g")+T(110,31,"GAS","g",9,"middle",180)+M(110,52,110,62)+L(20,80,90,80,"y")+L(130,80,200,80,"y")+T(110,84,"GAS","y",10),"elegir · ↵"),
"Invertir cambia el sentido de líneas, polilíneas, splines y hélices: el primer vértice pasa a ser el último. Corrige tipos de línea con texto que aparecen al revés.");
add(T2,"Caso","Un sombreado tapa las líneas de los muros y querés que las líneas queden por encima del sombreado. "+Q,
CAD("Ordenar objetos","Modificar (panel expandido) › Ordenar objetos › Traer al frente","_DRAWORDER",F("40,25 180,25 180,85 40,85","h","g")+`<g stroke-width='3'>${R(40,25,140,60,"w")}</g>`+T(110,102,"muros al frente","w",8),"elegir los muros · ↵ · F (Frente)"),
"Ordenar objetos cambia qué se dibuja por encima de qué: traer al frente, enviar al fondo, o encima o debajo de otro objeto. El desplegable también trae opciones rápidas para poner textos y cotas por delante.");
add(T2,"Caso","Al pegar varias veces el mismo dibujo quedaron líneas superpuestas, duplicadas una sobre otra, y querés limpiarlas. "+Q,
CAD("Suprimir objetos duplicados","Modificar (panel expandido) › Suprimir objetos duplicados","_OVERKILL",L(20,40,200,40,"r")+L(20,42,200,42,"w")+L(60,70,200,70,"r","4 3")+L(20,70,120,70,"w")+T(110,96,"duplicados eliminados","w",8),"elegir todo · ↵ · aceptar"),
"Suprimir objetos duplicados borra las copias exactas y une los tramos que se superponen. En la ventana se ajusta la tolerancia y qué propiedades se ignoran al comparar.");

// ───────────── 3 · ANOTACIÓN ─────────────
add(T3,"Caso","Tenés que escribir las notas generales del plano: un párrafo de varias líneas, con un título en negrita y viñetas. "+Q,
CAD("Texto múltiple","Anotación › Texto › Texto múltiple","_MTEXT",R(30,15,160,80,"g")+T(40,32,"NOTAS GENERALES","w",10,"start")+T(44,52,"• Medidas en metros","w",8.5,"start")+T(44,66,"• Verificar en obra","w",8.5,"start")+T(44,80,"• Cotas a eje","w",8.5,"start"),"dos esquinas · escribir · cerrar editor"),
"Texto múltiple crea un único objeto con párrafos, formatos (negrita, color, tamaño), viñetas, columnas y símbolos. Se edita con doble clic, en un editor parecido a un procesador de textos.");
add(T3,"Caso","Querés poner el nombre de cada ambiente (COCINA, BAÑO, ESTAR) como textos sueltos de una línea. "+Q,
CAD("Texto en una línea","Anotación › Texto › Texto en una línea","_TEXT",R(20,20,90,70,"w")+R(110,20,90,70,"w")+T(65,58,"COCINA","w",10)+T(155,58,"BAÑO","w",10)+X(40,58),"punto inicial · altura · ángulo · escribir · ↵ ↵"),
"Texto en una línea crea un objeto por cada renglón, ideal para rótulos cortos. Pide punto de inicio, altura y ángulo. Para párrafos con formato conviene Texto múltiple.");
add(T3,"Caso","Tenés que indicar en el plano el largo de un muro con una cota horizontal. "+Q,
CAD("Cota lineal","Anotación › Cota › Lineal","_DIMLINEAR",`<g stroke-width='3'>${L(40,70,180,70,"w")}</g>`+Dh(40,180,70,40,"4.25")+X(40,70)+X(180,70),"primer origen · segundo origen · ubicar la línea de cota"),
"La cota lineal mide la distancia horizontal o vertical entre dos puntos, según hacia dónde se arrastre. Medir, en cambio, sólo informa el valor y no deja nada dibujado.");
add(T3,"Caso","Tenés que acotar la longitud real de un muro inclinado, con la cota paralela al muro. "+Q,
CAD("Cota alineada","Anotación › Cota › Alineada","_DIMALIGNED",`<g stroke-width='3'>${L(40,88,170,38,"w")}</g>`+L(40,88,33,70,"v")+L(170,38,163,20,"v")+L(35,75,165,25,"v")+T(98,44,"5.00","v",8.5,"middle",-21)+X(40,88)+X(170,38),"primer origen · segundo origen · ubicar"),
"La cota alineada queda paralela a los dos puntos medidos, así que muestra la longitud verdadera de elementos inclinados. La lineal, en cambio, mediría sólo la proyección horizontal o vertical.");
add(T3,"Caso","Necesitás indicar el ángulo que forman dos muros que no son perpendiculares. "+Q,
CAD("Cota angular","Anotación › Cota › Angular","_DIMANGULAR",L(40,90,200,90,"w")+L(40,90,170,20,"w")+D("M110 90 A70 70 0 0 0 101.6 57.2","v")+T(122,72,"28°","v",9,"start"),"elegir una línea · elegir la otra · ubicar el arco"),
"La cota angular mide el ángulo entre dos líneas, el de un arco o el definido por tres puntos. Según dónde se ubique el arco de cota, muestra el ángulo agudo o su suplementario.");
add(T3,"Caso","Querés acotar el desarrollo de un muro curvo, es decir, su largo medido sobre la curva. "+Q,
CAD("Longitud de arco","Anotación › Cota › Longitud de arco","_DIMARC",`<g stroke-width='3'>${D("M40 95 A80 80 0 0 1 180 95","w")}</g>`+D("M28 92 A92 92 0 0 1 192 92","v")+T(110,18,"⌒ 6.28","v",9),"elegir el arco · ubicar"),
"La cota de longitud de arco mide el largo sobre la curva y antepone el símbolo de arco. La cota de radio o de diámetro mide el tamaño del arco, no su recorrido.");
add(T3,"Caso","Tenés que indicar el radio de la esquina redondeada de una mesada. "+Q,
CAD("Cota de radio","Anotación › Cota › Radio","_DIMRADIUS",L(30,90,130,90,"w")+L(170,50,170,10,"w")+D("M130 90 A40 40 0 0 0 170 50","w")+M(130,50,157,77,"v")+dot(130,50,"v")+T(118,44,"R 0.05","v",9,"end"),"elegir el arco · ubicar"),
"La cota de radio mide arcos y círculos y antepone la letra R. Para círculos completos suele usarse la cota de diámetro.");
add(T3,"Caso","Tenés que indicar el diámetro de una columna circular. "+Q,
CAD("Cota de diámetro","Anotación › Cota › Diámetro","_DIMDIAMETER",`<g stroke-width='2.5'>${C(110,55,30,"w")}</g>`+L(85,72,135,38,"v")+L(135,38,175,38,"v")+T(178,35,"Ø 0.30","v",9,"start"),"elegir el círculo · ubicar"),
"La cota de diámetro atraviesa el círculo por el centro y antepone el símbolo Ø. Se usa en columnas, caños y perforaciones.");
add(T3,"Caso","Tenés que indicar las coordenadas X e Y de los vértices de un terreno respecto del origen del dibujo. "+Q,
CAD("Cota por coordenadas","Anotación › Cota › Coordenada","_DIMORDINATE",P("60,80 150,80 170,30 80,25","w",true)+L(150,80,150,100,"v")+T(150,108,"X 12.00","v",8)+L(170,30,200,30,"v")+T(200,24,"Y 8.50","v",8,"end")+X(150,80)+X(170,30),"elegir el punto · arrastrar en X o en Y"),
"La cota por coordenadas muestra la distancia X o Y de un punto respecto del origen del sistema de coordenadas actual. Se usa en replanteos y en piezas mecánicas con muchas perforaciones.");
add(T3,"Caso","El centro de un arco muy grande queda fuera de la hoja y querés acotar su radio con una línea de cota quebrada. "+Q,
CAD("Cota con recodo","Anotación › Cota › Recodo","_DIMJOGGED",`<g stroke-width='3'>${D("M20 30 A220 220 0 0 1 200 60","w")}</g>`+P("150,40 120,70 130,74 100,104","v")+T(108,90,"R 45.00","v",9,"end"),"elegir el arco · centro aparente · ubicar · recodo"),
"La cota con recodo mide el radio desde un centro aparente que se elige dentro de la hoja; el quiebre indica que la línea no llega al centro real.");
add(T3,"Caso","Querés señalar un material con una flecha y un texto, por ejemplo revoque fino a la cal. "+Q,
CAD("Directriz múltiple","Anotación › Directriz múltiple","_MLEADER",F("20,20 60,20 60,95 20,95","h","w")+L(60,58,120,30,"v")+L(120,30,140,30,"v")+`<path d='M60 58 L70 50 L72 56 Z' fill='#62d26f' stroke='none'/>`+T(144,33,"Revoque fino","v",8.5,"start"),"punta de flecha · quiebre · escribir el texto"),
"La directriz múltiple es un objeto con flecha, línea de referencia y texto (o un bloque). Desde su desplegable se agregan o quitan líneas directrices y se alinean o agrupan varias directrices.");
add(T3,"Caso","Tenés que armar el cuadro de superficies de los ambientes, con filas y columnas, dentro del plano. "+Q,
CAD("Tabla","Anotación › Tabla","_TABLE",R(40,14,140,84,"w")+L(40,30,180,30,"w")+L(40,48,180,48,"w")+L(40,64,180,64,"w")+L(40,80,180,80,"w")+L(120,30,120,98,"w")+T(110,26,"SUPERFICIES","y",9)+T(48,42,"Cocina","w",8,"start")+T(172,42,"12.50","w",8,"end")+T(48,59,"Baño","w",8,"start")+T(172,59,"4.80","w",8,"end")+T(48,75,"Estar","w",8,"start")+T(172,75,"21.30","w",8,"end"),"columnas · filas · punto de inserción"),
"Tabla crea un objeto con celdas que admite textos, bloques y fórmulas tipo planilla (suma, promedio). También puede vincularse a un archivo de Excel.");

// ───────────── 4 · CAPAS ─────────────
add(T4,"Caso","Querés crear las capas MUROS, COTAS y MOBILIARIO y asignarle a cada una su color y tipo de línea. "+Q,
CAD("Propiedades de capa","Capas › Propiedades de capa","_LAYER",R(30,10,160,90,"g")+[["0","#e9eef3"],["MUROS","#e9eef3"],["COTAS","#62d26f"],["MOBILIARIO","#4fd1e3"]].map(([n,c],i) => `<rect x='42' y='${22+i*19}' width='9' height='9' fill='${c}' stroke='none'/>`+T(60,30+i*19,n,"w",9,"start")+C(170,26+i*19,4,"y")).join(""),"Nueva capa · nombre · color · tipo de línea"),
"El administrador de propiedades de capas permite crear capas y fijar su color, tipo de línea, grosor, si se imprimen y su estado. Dibujar cada tipo de elemento en su capa permite controlar la visibilidad y la impresión por grupos.");
add(T4,"Caso","Querés ocultar momentáneamente toda la capa de mobiliario tocando uno de sus objetos, sin abrir el administrador. "+Q,
CAD("Desactivar capa","Capas › Desactivar","_LAYOFF",R(25,15,170,80,"w")+L(110,15,110,60,"w")+mesaSillas(-50,"g")+K(60,55)+T(110,106,"MOBILIARIO desactivada","g",8),"tocar un objeto de la capa · ↵"),
"Desactivar oculta la capa del objeto elegido. Los objetos ocultos no se ven ni se imprimen, pero se siguen regenerando. Se vuelven a mostrar con Activar todas las capas o desde la lista de capas.");
add(T4,"Caso","Querés ver y trabajar sólo con la capa de instalaciones eléctricas, ocultando o atenuando todas las demás. "+Q,
CAD("Aislar capa","Capas › Aislar","_LAYISO",R(25,15,170,80,"g")+L(110,15,110,60,"g")+`<g stroke-width='2'>${P("40,30 90,30 90,75 150,75","y")+C(40,30,5,"y")+C(150,75,5,"y")+C(90,52,5,"y")}</g>`+T(110,106,"ELECTRICIDAD aislada","y",8),"tocar un objeto de la capa · ↵"),
"Aislar deja visible sólo la capa de los objetos elegidos; las demás se desactivan o se atenúan y bloquean, según la configuración. Desaislar (_LAYUNISO) devuelve todo al estado anterior.");
add(T4,"Caso","Una capa tiene muchísimos objetos y querés ocultarla de modo que AutoCAD tampoco la procese al regenerar, para que el dibujo vaya más rápido. "+Q,
CAD("Inutilizar capa","Capas › Inutilizar","_LAYFRZ",R(30,15,160,80,"w")+F("30,15 190,15 190,95 30,95","h","g")+T(110,64,"❄","c",30),"tocar un objeto de la capa · ↵"),
"Inutilizar oculta la capa y la excluye de la regeneración, lo que acelera dibujos grandes. La capa actual no puede inutilizarse. Se reutiliza con Reutilizar todas las capas o desde la lista.");
add(T4,"Caso","Querés que la capa de muros se siga viendo, pero que nadie pueda moverla ni borrarla por error. "+Q,
CAD("Bloquear capa","Capas › Bloquear","_LAYLCK",`<g opacity='.55'>${R(30,15,160,80,"w")+L(110,15,110,60,"w")}</g>`+candado(160,26)+K(70,95),"tocar un objeto de la capa · ↵"),
"Bloquear deja la capa visible pero impide seleccionar y modificar sus objetos; se ven atenuados y con un candado. Se puede seguir apuntando a ellos con referencias a objetos. Desbloquear (_LAYULK) la libera.");
add(T4,"Caso","Querés empezar a dibujar en la misma capa en que está una línea existente, sin buscar su nombre en la lista. "+Q,
CAD("Establecer como actual","Capas › Establecer como actual","_LAYMCUR",L(30,40,190,40,"v")+K(110,40)+T(110,80,"Capa actual: COTAS","v",10),"tocar el objeto"),
"Establecer como actual convierte en capa actual la del objeto elegido. Todo lo que se dibuje desde entonces queda en esa capa.");
add(T4,"Caso","Varias cotas quedaron por error en la capa MUROS y querés pasarlas a la capa de otra cota que está bien. "+Q,
CAD("Igualar capa","Capas › Igualar capa","_LAYMCH",Dh(30,100,40,30,"3.00","w")+Dh(130,200,40,30,"2.50","v")+M(65,50,160,50)+T(110,82,"MUROS → COTAS","v",9),"elegir las cotas · ↵ · tocar el objeto de destino"),
"Igualar capa cambia la capa de los objetos elegidos por la de un objeto de destino. Igualar propiedades, en cambio, copia también color, tipo de línea y otras propiedades.");
add(T4,"Caso","Querés pasar unos objetos a la capa que tenés como actual, sin tocar otro objeto de referencia. "+Q,
CAD("Cambiar a capa actual","Capas (panel expandido) › Cambiar a capa actual","_LAYCUR",C(60,50,18,"w")+C(110,50,18,"w")+M(130,50,150,50)+C(175,50,18,"c")+T(110,92,"→ capa actual","c",9),"elegir · ↵"),
"Cambiar a capa actual mueve los objetos elegidos a la capa actual. A diferencia de Igualar capa, no hace falta tocar un objeto de destino.");
add(T4,"Caso","Ocultaste varias capas mientras trabajabas y ahora querés volver a mostrarlas todas de una vez. "+Q,
CAD("Activar todas las capas","Capas (panel expandido) › Activar todas las capas","_LAYON",R(25,15,170,80,"w")+L(110,15,110,60,"w")+mesaSillas(-50,"c")+P("130,30 175,30 175,80","y")+Dh(25,195,95,104,"8.50"),"un clic"),
"Activar todas las capas vuelve visibles las capas desactivadas. No afecta a las inutilizadas, que se recuperan con Reutilizar todas las capas.");
add(T4,"Caso","Cambiaste el color y el estado de varias capas y querés deshacer sólo esos cambios de capas, sin deshacer lo que dibujaste. "+Q,
CAD("Capa previa","Capas (panel expandido) › Capa previa","_LAYERP",D("M150 40 A40 40 0 1 0 150 75","w")+`<path d='M150 30 L158 44 L142 44 Z' fill='#e9eef3' stroke='none'/>`+T(110,104,"estado de capas anterior","w",8),"un clic por cada paso atrás"),
"Capa previa deshace los cambios de configuración de capas (color, activación, inutilización) uno por uno, sin afectar la geometría. Deshacer (Ctrl+Z), en cambio, también revertiría lo dibujado.");
add(T4,"Caso","Querés revisar una por una qué objetos tiene cada capa, viendo sólo la capa elegida en una lista. "+Q,
CAD("Recorrer capas","Capas (panel expandido) › Recorrer capas","_LAYWALK",R(14,14,70,82,"g")+["0","MUROS","COTAS","MOBIL."].map((n,i) => (i===2?`<rect x='16' y='${20+i*18}' width='66' height='14' fill='#3c7dd9' stroke='none'/>`:"")+T(22,31+i*18,n,"w",8.5,"start")).join("")+Dh(110,200,60,45,"4.25")+L(110,60,200,60,"g","2 3"),"elegir capas en la lista"),
"Recorrer capas abre una lista y muestra sólo las capas seleccionadas en ella. Al cerrar la ventana se restablece la visibilidad anterior, salvo que se desactive esa opción.");
add(T4,"Caso","Tenés dos capas, MUEBLES y MOBILIARIO, que son lo mismo. Querés pasar todos los objetos a una sola y eliminar la otra. "+Q,
CAD("Fusionar capas","Capas (panel expandido) › Fusionar","_LAYMRG",T(55,35,"MUEBLES","c",9)+T(55,80,"MOBILIARIO","c",9)+M(95,35,135,55)+T(170,58,"MOBILIARIO","c",9),"elegir la capa a fusionar · ↵ · elegir la de destino"),
"Fusionar capas mueve los objetos de una o más capas a la capa de destino y elimina las capas de origen. Sirve para ordenar dibujos recibidos de otras personas.");
add(T4,"Caso","Querés eliminar una capa que todavía tiene objetos, borrando también esos objetos. "+Q,
CAD("Suprimir capa","Capas (panel expandido) › Suprimir","_LAYDEL",R(50,25,120,60,"r","4 3")+L(50,25,170,85,"r")+L(170,25,50,85,"r")+T(110,104,"capa y objetos eliminados","r",8),"elegir la capa · confirmar"),
"Suprimir capa borra la capa y todos sus objetos, incluso los que estén dentro de bloques. Purgar, en cambio, sólo elimina capas vacías.");

// ───────────── 5 · BLOQUE ─────────────
add(T5,"Caso","Dibujaste una silla y vas a usarla 40 veces en el proyecto. Querés guardarla como un único objeto reutilizable. "+Q,
CAD("Crear bloque","Bloque › Crear","_BLOCK",`<g transform='translate(110 52) scale(3) translate(-110 -52)'>${silla(110,52,0,"c")}</g>`+R(80,22,60,58,"g")+X(92,80)+T(110,100,"SILLA","c",9),"nombre · punto base · designar objetos · Aceptar"),
"Crear bloque guarda los objetos elegidos con un nombre y un punto base. Todas las inserciones de un bloque comparten la misma definición, lo que ahorra memoria y permite cambiarlas todas juntas.");
add(T5,"Caso","Querés colocar en la planta un bloque de inodoro que ya está definido en el dibujo. "+Q,
CAD("Insertar","Bloque › Insertar","_INSERT",R(20,20,180,75,"w")+`<g stroke='#4fd1e3'>${E(90,58,12,16,"c")+R(80,30,20,10,"c")}</g>`+G(90,30)+`<g stroke='#4fd1e3' opacity='.7'>${E(150,58,12,16,"c")+R(140,30,20,10,"c")}</g>`+K(150,30),"elegir el bloque · punto de inserción · escala · rotación"),
"Insertar coloca un bloque del dibujo actual, de otro archivo o de las bibliotecas. Al insertarlo se puede cambiar la escala y la rotación.");
add(T5,"Caso","Querés cambiar el diseño de la silla y que cambien a la vez las 40 sillas ya colocadas. "+Q,
CAD("Editor de bloques","Bloque › Editar","_BEDIT",`<rect x='0' y='0' width='220' height='110' fill='#3a3f4a' stroke='none'/>`+`<g transform='translate(110 52) scale(3) translate(-110 -52)'>${silla(110,52,0,"y")}</g>`+T(110,102,"Editor de bloques · SILLA","w",8),"elegir el bloque · editar · Cerrar editor · Guardar"),
"El Editor de bloques abre la definición del bloque en un entorno aparte; al guardar, se actualizan todas las inserciones. También se abre con doble clic sobre un bloque.");
add(T5,"Caso","Querés que el bloque del rótulo de cada ambiente pida el nombre y la superficie cada vez que lo insertás. "+Q,
CAD("Definir atributos","Bloque (panel expandido) › Definir atributos","_ATTDEF",R(55,25,110,55,"w")+T(110,48,"NOMBRE","y",11)+T(110,68,"SUPERFICIE","y",9),"etiqueta · mensaje · valor por defecto · ubicar"),
"Un atributo es un texto variable dentro de un bloque. Se definen la etiqueta, el mensaje que se muestra al insertar y un valor por defecto; después se incluye en el bloque al crearlo.");
add(T5,"Caso","Querés cambiar el valor de superficie que aparece en un rótulo ya insertado, que es un bloque con atributos. "+Q,
CAD("Editar atributos","Bloque › Editar atributos › Único","_EATTEDIT",R(55,25,110,55,"w")+T(110,48,"COCINA","w",11)+T(110,68,"12.50 m²","c",9)+K(150,68),"elegir el bloque · cambiar el valor"),
"Editar atributos abre una ventana con los atributos de esa inserción para cambiar sus valores, su texto y sus propiedades. También se abre con doble clic sobre el bloque.");
add(T5,"Caso","Querés cambiar el orden en que se piden los atributos de un bloque, o sus propiedades en todas las inserciones. "+Q,
CAD("Gestionar atributos","Bloque (panel expandido) › Gestionar atributos","_BATTMAN",R(40,14,140,82,"g")+["NOMBRE","SUPERFICIE","NIVEL"].map((n,i) => T(52,36+i*20,n,"w",9,"start")+T(168,36+i*20,i===1?"↑":"","c",10,"end")).join(""),"elegir el bloque · Subir / Bajar · Sincronizar"),
"El Administrador de atributos de bloque cambia el orden, las propiedades y los mensajes de los atributos de la definición. Con Sincronizar aplica los cambios a las inserciones existentes.");

// ───────────── 6 · PROPIEDADES ─────────────
add(T6,"Caso","Querés que una línea tenga el mismo color, capa y tipo de línea que otra ya dibujada. "+Q,
CAD("Igualar propiedades","Propiedades › Igualar propiedades","_MATCHPROP",L(30,30,190,30,"m","10 3 2 3")+K(110,30)+L(30,80,190,80,"g")+M(110,40,110,70)+T(40,74,"destino","w",8,"start"),"objeto de origen · objetos de destino · ↵"),
"Igualar propiedades copia del objeto de origen la capa, el color, el tipo y el grosor de línea, la escala de tipo de línea y otras propiedades. La opción Parámetros elige cuáles se copian.");
add(T6,"Caso","Querés que una sola línea se vea en rojo, aunque su capa sea blanca. "+Q,
CAD("Color de objeto","Propiedades › Color","_COLOR",L(30,30,190,30,"w")+L(30,55,190,55,"r")+L(30,80,190,80,"w")+T(110,104,"PorCapa → Rojo","r",8),"elegir la línea · desplegable Color · Rojo"),
"El desplegable Color asigna un color directo al objeto. Lo recomendable es dejar PorCapa y controlar el color desde la capa, así los cambios se hacen en un solo lugar.");
add(T6,"Caso","Querés que los muros cortados se vean e impriman con una línea más gruesa que el resto. "+Q,
CAD("Grosor de línea","Propiedades › Grosor de línea","_LWEIGHT",`<g stroke-width='4.5'>${R(30,20,160,70,"w")}</g>`+L(70,55,150,55,"w")+T(110,104,"0.50 mm · ver con GLN","w",8),"elegir · desplegable Grosor · 0.50 mm"),
"El grosor de línea define el espesor al imprimir. En pantalla sólo se ve si está activado Mostrar grosor de línea en la barra de estado. Lo habitual es asignarlo por capa.");
add(T6,"Caso","Tenés que dibujar el eje de simetría de una pieza con línea de trazo y punto. "+Q,
CAD("Tipo de línea","Propiedades › Tipo de línea","_LINETYPE",L(110,6,110,104,"m","14 3 2 3")+P("40,30 90,30 90,80 40,80","w")+P("180,30 130,30 130,80 180,80","w")+T(150,104,"CENTER","m",8),"Otro… · Cargar · CENTER · asignar"),
"Antes de usar un tipo de línea hay que cargarlo desde el desplegable (Otro… › Cargar). Si los trazos se ven demasiado chicos o grandes, se ajusta la escala general con LTSCALE.");
add(T6,"Caso","Querés que un sombreado de fondo se vea más suave, sin cambiarle el color. ¿Qué propiedad ajustás?",
CAD("Transparencia","Propiedades (panel expandido) › Transparencia","",`<g opacity='.4'>${F("30,20 190,20 190,90 30,90","h","w")}</g>`+R(30,20,160,70,"w")+T(110,104,"transparencia 60","w",8),"elegir · deslizar Transparencia"),
"La transparencia va de 0 (opaco) a 90. Puede asignarse por capa o por objeto, y para que se vea hay que activar Transparencia en la barra de estado.");
add(T6,"Caso","Querés ver en una ventana de texto todos los datos de un objeto: capa, longitud, área y coordenadas. "+Q,
CAD("Lista","Propiedades (panel expandido) › Lista","_LIST",R(30,12,160,86,"g")+["POLILÍNEA  Capa: MUROS","Área: 32.40","Perímetro: 23.20","en X=12.00 Y=8.50"].map((t,i) => T(40,32+i*18,t,"w",8.5,"start")).join(""),"elegir · ↵"),
"Lista muestra la información de la base de datos del objeto (tipo, capa, espacio, medidas, coordenadas) en la ventana de texto. La paleta Propiedades (Ctrl+1) muestra datos parecidos y además permite editarlos.");

// ───────────── 7 · GRUPOS ─────────────
add(T7,"Caso","Querés que una mesa y sus 4 sillas se seleccionen juntas, pero sin convertirlas en bloque. "+Q,
CAD("Agrupar","Grupos › Agrupar","_GROUP",mesaSillas(0,"c")+R(75,15,70,80,"g")+G(110,55),"elegir · ↵ (o N ↵ para darle nombre)"),
"Agrupar une objetos para seleccionarlos juntos, pero cada uno sigue siendo independiente y no hay una definición compartida. Un bloque, en cambio, es un objeto único que se repite.");
add(T7,"Caso","Tenés un grupo de mesa y sillas y querés deshacerlo para que cada objeto se seleccione suelto otra vez. "+Q,
CAD("Desagrupar","Grupos › Desagrupar","_UNGROUP",mesaSillas(0,"c")+G(110,55)+G(98,30)+G(122,30)+G(98,80)+G(122,80),"elegir el grupo"),
"Desagrupar elimina el grupo; los objetos quedan como estaban, sueltos.");
add(T7,"Caso","Querés sacar una silla de un grupo sin deshacer el grupo entero. "+Q,
CAD("Editar grupo","Grupos (panel expandido) › Editar grupo","_GROUPEDIT",R(85,38,50,34,"c")+silla(98,30,0,"c")+silla(122,30,0,"c")+silla(98,80,180,"c")+silla(170,80,180,"r")+M(130,80,158,80)+T(170,102,"− silla","r",8),"elegir el grupo · R ↵ (Suprimir) · elegir la silla · ↵"),
"Editar grupo permite agregar objetos a un grupo, quitarlos o cambiarle el nombre, sin deshacerlo.");
add(T7,"Caso","Querés tocar una sola silla dentro de un grupo sin desagruparlo, desactivando un momento la selección por grupos. ¿Qué usás?",
CAD("Selección de grupo","Grupos › Selección de grupo activada/desactivada","",mesaSillas(0,"c")+`<g stroke-width='2.5'>${silla(122,80,180,"b")}</g>`+K(122,80)+T(40,104,"Ctrl+Mayús+A","w",8,"start"),"Ctrl+Mayús+A · tocar la silla"),
"El botón Selección de grupo alterna entre seleccionar el grupo entero o sus objetos sueltos; el atajo es Ctrl+Mayús+A y controla la variable PICKSTYLE.");

// ───────────── 8 · UTILIDADES ─────────────
add(T8,"Caso","Querés saber la distancia entre dos puntos sin dejar una cota dibujada. "+Q,
CAD("Medir · Distancia","Utilidades › Medir › Distancia","_MEASUREGEOM",X(40,75)+X(180,40)+L(40,75,180,40,"v","4 3")+Tip(80,82,"Distancia = 4.25"),"D ↵ · punto 1 · punto 2"),
"Medir distancia informa la longitud y los incrementos en X e Y entre dos puntos, sin dibujar nada. El comando DIST hace lo mismo.");
add(T8,"Caso","El cliente te pregunta cuántos m² tiene el living. Sólo querés saber el dato, sin dibujar nada. "+Q,
CAD("Medir · Área","Utilidades › Medir › Área","_MEASUREGEOM",F("40,20 170,20 170,85 90,85 90,60 40,60","v","v")+K(170,85)+Tip(100,92,"Área = 32.40"),"AR ↵ · clic en las esquinas · ↵   (u O ↵ para un objeto)"),
"Medir área calcula superficie y perímetro marcando vértices o eligiendo un objeto cerrado. Con las opciones Añadir y Sustraer suma o resta varias áreas.");
add(T8,"Caso","Querés ver medidas en vivo con sólo pasar el mouse por dentro de los ambientes, sin hacer clic. "+Q,
CAD("Medir · Rápido","Utilidades › Medir › Rápido","_MEASUREGEOM",R(30,15,160,80,"w")+L(30,55,190,55,"o")+L(110,15,110,95,"o")+T(70,51,"4.00","o",8)+T(150,51,"4.00","o",8)+T(114,35,"2.00","o",8,"start")+K(110,55),"Q ↵ · mover el cursor"),
"Medir rápido muestra al instante las distancias y ángulos de los objetos cercanos al cursor. Dentro de un área cerrada, un clic muestra su superficie.");
add(T8,"Caso","Querés seleccionar todos los círculos de radio 0,15 del dibujo para cambiarles la capa de una vez. "+Q,
CAD("Selección rápida","Utilidades › Selección rápida","_QSELECT",[[40,30,6],[80,30,10],[120,30,6],[160,30,6],[40,75,10],[80,75,6],[120,75,10],[160,75,6]].map(([x,y,r]) => C(x,y,r,r===6?"b":"g")+(r===6?G(x,y-r):"")).join("")+T(110,104,"Radio = 0.15","b",8),"tipo Círculo · propiedad Radio · = 0.15"),
"Selección rápida arma un conjunto de selección por tipo de objeto y valor de una propiedad (capa, color, radio, etc.). Después se cambian juntos en la paleta Propiedades.");
add(T8,"Caso","Querés seleccionar de una vez todos los objetos del dibujo que no estén en capas bloqueadas o inutilizadas. "+Q,
CAD("Seleccionar todo","Utilidades › Seleccionar todo","_AI_SELALL",`<g stroke='#6b9bff'>${R(30,20,70,50,"b")+C(150,45,22,"b")+L(30,90,190,90,"b")}</g>`+G(30,20)+G(100,70)+G(150,45)+G(30,90)+G(190,90)+T(200,14,"Ctrl+A","w",8,"end"),"Ctrl+A"),
"Seleccionar todo (Ctrl+A) toma todos los objetos visibles y desbloqueados del espacio actual.");
add(T8,"Caso","Querés conocer las coordenadas X, Y y Z de una esquina del terreno. "+Q,
CAD("ID de punto","Utilidades › ID de punto","_ID",P("40,90 40,30 150,30","w")+X(150,30)+Tip(90,45,"X=12.00 Y=8.50 Z=0"),"clic en el punto"),
"ID de punto muestra las coordenadas del punto marcado en la línea de comandos. Conviene usarlo con referencia a objetos para tomar el punto exacto.");
add(T8,"Caso","Querés calcular 3,40 × 2,75 dentro de AutoCAD y usar el resultado directamente como medida. "+Q,
CAD("Calculadora rápida","Utilidades › Calculadora rápida","_QUICKCALC",R(60,10,100,90,"g")+R(70,20,80,22,"c")+T(146,35,"9.35","c",11,"end")+[0,1,2].map(r => [0,1,2,3].map(c => R(70+c*21,50+r*16,15,11,"w")).join("")).join(""),"Ctrl+8 · escribir 3.4*2.75 · usar el valor"),
"La Calculadora rápida (Ctrl+8) hace cálculos, conversiones de unidades y operaciones con coordenadas. También puede abrirse en medio de un comando, con 'QC, para usar el resultado como valor.");

// ───────────── 9 · PORTAPAPELES ─────────────
add(T9,"Caso","Querés llevar unos muebles de un archivo a otro dibujo abierto, dejando los originales donde están. ¿Qué usás para copiarlos?",
CAD("Copiar al portapapeles","Portapapeles › Copiar al portapapeles","_COPYCLIP",R(10,15,90,80,"g")+T(55,106,"Dibujo1","w",8)+R(120,15,90,80,"g")+T(165,106,"Dibujo2","w",8)+mesaSillas(-55,"c")+M(100,55,120,55),"elegir · Ctrl+C"),
"Copiar al portapapeles (Ctrl+C) guarda una copia de los objetos para pegarlos en otro dibujo o en otro programa. No confundir con Copiar del panel Modificar, que copia dentro del mismo dibujo.");
add(T9,"Caso","Copiaste objetos al portapapeles y querés colocarlos en el dibujo que tenés abierto. "+Q,
CAD("Pegar","Portapapeles › Pegar","_PASTECLIP",mesaSillas(0,"c")+K(85,72)+T(110,104,"Ctrl+V","w",8),"Ctrl+V · punto de inserción"),
"Pegar (Ctrl+V) inserta lo que hay en el portapapeles. Por defecto lo toma desde la esquina inferior izquierda de los objetos copiados.");
add(T9,"Caso","Querés pasar una puerta a otro dibujo y que, al pegarla, quede tomada desde la bisagra. "+Q,
CAD("Copiar con punto base","Portapapeles › Copiar con punto base","_COPYBASE",L(40,90,40,20,"c")+D("M40 20 A70 70 0 0 1 110 90","c")+X(40,90)+T(54,104,"punto base","v",8,"start")+T(200,14,"Ctrl+Mayús+C","w",8,"end"),"Ctrl+Mayús+C · punto base · elegir · ↵"),
"Copiar con punto base (Ctrl+Mayús+C) pide un punto de referencia; al pegar, los objetos cuelgan del cursor desde ese punto. Así quedan ubicados con precisión.");
add(T9,"Caso","Querés pegar lo copiado como un único objeto bloque, en lugar de objetos sueltos. "+Q,
CAD("Pegar como bloque","Portapapeles › Pegar › Pegar como bloque","_PASTEBLOCK",mesaSillas(0,"c")+G(85,88)+T(110,104,"Ctrl+Mayús+V","w",8),"Ctrl+Mayús+V · punto de inserción"),
"Pegar como bloque inserta el contenido del portapapeles como un bloque con nombre automático. Se puede renombrar después con el comando RENOMBRA (_RENAME).");
add(T9,"Caso","Querés que lo que pegás quede exactamente en la misma posición que tenía en el archivo de origen. "+Q,
CAD("Pegar en coordenadas originales","Portapapeles › Pegar › Pegar en coordenadas originales","_PASTEORIG",R(10,15,90,80,"g")+R(120,15,90,80,"g")+R(30,40,30,25,"c")+R(140,40,30,25,"c")+X(30,65)+X(140,65)+T(30,78,"12,8","v",7)+T(140,78,"12,8","v",7),"Pegar en coordenadas originales"),
"Pegar en coordenadas originales coloca los objetos en las mismas coordenadas del dibujo de origen, sin pedir punto. Es útil entre planos que comparten el mismo origen, como plantas de distintos pisos.");
add(T9,"Caso","Querés quitar unos objetos de un dibujo para llevarlos a otro archivo. "+Q,
CAD("Cortar","Portapapeles › Cortar","_CUTCLIP",R(10,15,90,80,"g")+R(120,15,90,80,"g")+R(35,40,30,25,"g")+M(70,52,140,52)+R(150,40,30,25,"c")+T(110,106,"Ctrl+X","w",8),"elegir · Ctrl+X · ir al otro dibujo · Ctrl+V"),
"Cortar (Ctrl+X) quita los objetos del dibujo y los guarda en el portapapeles para pegarlos en otro lugar.");

// ───────────── 10 · DISTINCIONES ─────────────
add(T10,"Distinción","Desplazar y Copiar: ¿qué diferencia hay?",tabla(["","Desplazar","Copiar"],[["El original","<strong>Se mueve</strong>","<strong>Queda en su lugar</strong>"],["Resultado","El mismo objeto, en otra posición","Una o varias copias nuevas"],["Comando","_MOVE","_COPY"]]),
"Los dos piden un punto base y un destino, y los dos están en el panel Modificar. Si después de Copiar borrás el original, el resultado es el mismo que Desplazar.");
add(T10,"Distinción","Recortar y Partir: ¿qué diferencia hay?",tabla(["","Recortar","Partir"],[["Cómo corta","Hasta un <strong>borde</strong> (otro objeto)","Entre <strong>dos puntos</strong> que marcás"],["Uso típico","Sobrantes de muros que se cruzan","Vanos de puertas y ventanas"],["Comando","_TRIM","_BREAK"]]),
"Recortar necesita otro objeto que haga de borde. Partir no necesita borde: corta donde marcás, aunque no haya nada que cruce.");
add(T10,"Distinción","Estirar y Escala: ¿qué diferencia hay?",tabla(["","Estirar","Escala"],[["Qué cambia","Mueve <strong>algunos vértices</strong>: deforma","Agranda o reduce <strong>todo por igual</strong>"],["Proporciones","Cambian","Se mantienen"],["Selección","Ventana de captura (derecha a izquierda)","Cualquiera"]]),
"Con Estirar, una habitación de 4 × 3 puede pasar a 5 × 3. Con Escala, un factor 2 la convierte en 8 × 6.");
add(T10,"Distinción","Empalme y Chaflán: ¿qué diferencia hay?",tabla(["","Empalme","Chaflán"],[["Esquina","<strong>Redondeada</strong> con un arco","<strong>Cortada</strong> con una recta"],["Se define por","El radio","Dos distancias, o distancia y ángulo"],["Con valor 0","Esquina viva","Esquina viva"]]),
"Los dos están en el mismo botón del panel Modificar. Con radio o distancias 0 sirven para cerrar esquinas que no se tocan o se pasan.");
add(T10,"Distinción","Texto en una línea y Texto múltiple: ¿qué diferencia hay?",tabla(["","Texto en una línea","Texto múltiple"],[["Objetos","<strong>Uno por renglón</strong>","<strong>Un solo objeto</strong> para todo el párrafo"],["Formato","Uniforme","Negrita, colores, viñetas, columnas"],["Uso típico","Rótulos cortos","Notas y especificaciones"]]),
"Texto en una línea es más liviano y simple de mover renglón por renglón. Texto múltiple ajusta el párrafo al ancho del recuadro.");
add(T10,"Distinción","Desactivar, Inutilizar y Bloquear una capa: ¿qué hace cada una?",tabla(["","Se ve","Se edita","Se regenera"],[["<strong>Desactivar</strong>","No","No","Sí"],["<strong>Inutilizar</strong>","No","No","No (más rápido)"],["<strong>Bloquear</strong>","Sí, atenuada","No","Sí"]]),
"Desactivar es para ocultar un momento. Inutilizar conviene para capas pesadas que no vas a usar. Bloquear protege lo que tiene que seguir viéndose como referencia.");
add(T10,"Distinción","Bloque y Grupo: ¿qué diferencia hay?",tabla(["","Bloque","Grupo"],[["Qué es","<strong>Un objeto único</strong> con una definición compartida","<strong>Objetos sueltos</strong> que se seleccionan juntos"],["Si cambio uno","Cambian <strong>todas las inserciones</strong>","Cambia sólo ese"],["Atributos","Puede tener","No tiene"]]),
"Conviene bloque para elementos que se repiten (sillas, sanitarios, rótulos). Conviene grupo para juntar cosas un rato sin crear definiciones nuevas.");
add(T10,"Distinción","Dividir y Graduar: ¿qué diferencia hay?",tabla(["","Dividir","Graduar"],[["Qué indicás","<strong>La cantidad</strong> de partes","<strong>La distancia</strong> entre marcas"],["Tramos","Todos iguales","El último puede quedar más corto"],["Comando","_DIVIDE","_MEASURE"]]),
"Los dos ponen puntos o bloques sobre el objeto sin cortarlo. En una línea de 12 m, Dividir en 6 marca cada 2 m; Graduar cada 5 m deja un último tramo de 2 m.");
add(T10,"Distinción","Medir (Utilidades) y una cota (Anotación): ¿qué diferencia hay?",tabla(["","Medir","Cota"],[["Resultado","<strong>Sólo informa</strong> el valor en pantalla","<strong>Queda dibujada</strong> en el plano"],["Se imprime","No","Sí"],["Uso típico","Consultar mientras dibujás","Documentar medidas"]]),
"Medir sirve para comprobar sin ensuciar el dibujo. La cota es asociativa: si el objeto cambia, su valor se actualiza.");
add(T10,"Distinción","Línea y Polilínea: ¿qué diferencia hay?",tabla(["","Línea","Polilínea"],[["Objetos","<strong>Uno por tramo</strong>","<strong>Uno solo</strong> para todos los tramos"],["Arcos y grosor","No","Sí"],["Área y desfase","Por partes","De todo el contorno de una vez"]]),
"Para contornos de terrenos, ambientes o muros conviene polilínea. Se puede pasar de una a otra con Editar polilínea (Juntar) y con Descomponer.");
add(T10,"Distinción","Cota lineal y cota alineada: ¿qué diferencia hay en un muro inclinado?",tabla(["","Lineal","Alineada"],[["Qué mide","La <strong>proyección</strong> horizontal o vertical","La <strong>longitud verdadera</strong>"],["Línea de cota","Horizontal o vertical","Paralela al muro"],["Comando","_DIMLINEAR","_DIMALIGNED"]]),
"En elementos horizontales o verticales las dos dan lo mismo. En un muro inclinado, sólo la alineada muestra su largo real.");
add(T10,"Distinción","Copiar (Modificar) y Copiar al portapapeles: ¿qué diferencia hay?",tabla(["","Copiar","Copiar al portapapeles"],[["Destino","<strong>El mismo dibujo</strong>","<strong>Otro dibujo</strong> u otro programa"],["Pasos","Copia y ubica en un solo comando","Ctrl+C y después Ctrl+V"],["Comando","_COPY","_COPYCLIP"]]),
"Copiar del panel Modificar repite copias dentro del dibujo actual. El portapapeles sirve para llevar objetos entre archivos.");
}
});
})();
