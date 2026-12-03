# Anki Pro

Tarjetas con repetición espaciada, al estilo Anki, para estudiar leyes, decretos y reglamentos. En **Mazos** elegís qué norma estudiar. Cada tarjeta apunta a un núcleo funcional de un artículo (reglas, datos y medidas, condiciones, excepciones, facultades, prohibiciones, definiciones, distinciones y casos prácticos).

Mazos incluidos:

| Mazo | Artículos | Tarjetas |
|---|---|---|
| Código de Edificación de Viedma (2018) | 1 a 106 | 380 |
| Reglamento del Régimen de Promociones Policiales (Anexo I, Decreto 1646/87) | 1 a 18 | 71 |
| R.N.S.A.: Reglamento de Normas para los Sumarios Administrativos (Anexo I, Decreto 32/94) | 1 a 128 | 237 |
| Ley Orgánica de la Policía de Río Negro (Ley 5184) | 1 a 70 | 203 |
| Historia argentina (1806–1880) — mazo por temas, con explicación | 8 temas | 58 |
| Contabilidad Financiera IFRS (Weygandt, Kimmel, Kieso, 3ª ed.) — con submazos por capítulo | Cap. 1 a 14 y apéndices E a I | 850 |
| Administración (Robbins y Coulter, 13ª ed.) — con submazos por capítulo | Libro completo: cap. 1 a 18 y los tres módulos | 584 |
| Balística aplicada al tiro de largo alcance (Bryan Litz, 3ª ed.; original: *Applied Ballistics for Long Range Shooting*) — con submazos por capítulo | Libro completo: cap. 1 a 19, resumen y apéndice B | 344 |
| Balística: teoría y diseño de armas y municiones (Carlucci y Jacobson, 3ª ed.; original: *Ballistics: Theory and Design of Guns and Ammunition*) — Partes 1 a 3 | Cap. 1 a 6 (balística interior), cap. 7 a 14 (balística exterior) y cap. 15 a 21 (balística terminal) | 590 |
| Las 77 máscaras del poder humano (Phon Piseth) — casos prácticos, con submazos por parte | Las 77 máscaras (9 partes), 3 casos por máscara, con dibujo de cada máscara | 231 |
| AutoCAD · Ficha Inicio — casos prácticos: la respuesta es el comando, con su ruta en la cinta, el nombre global y un dibujo estilo AutoCAD | Los 9 paneles de la ficha Inicio y 12 distinciones | 121 |

Las tarjetas salen en orden aleatorio (el mismo en todos tus dispositivos). Tocás **Mostrar respuesta**, y después elegís **Otra vez**, **Difícil**, **Bien** o **Fácil**. Cada botón muestra cuándo vuelve la tarjeta. Debajo de cada respuesta podés desplegar el texto completo del artículo.

## Usarla como app

La app es una página estática. Con GitHub Pages queda en `https://fra801.github.io/Anki-Pro/`.
Desde el celular, abrí esa dirección y elegí **Agregar a pantalla de inicio**.

## Llevar los mazos a Anki

En **Progreso → Llevar a Anki** se descarga el mazo como `.apkg` para Anki (computadora, AnkiDroid o AnkiMobile), con el mismo diseño de tarjeta y el desplegable. El progreso de cada app es independiente. Los archivos se generan con `python3 tools/export_anki.py`.

## Guardar el progreso con tu cuenta

En **Progreso → Cuenta y copia de seguridad** pegás un token de GitHub con el permiso `gist`. La app crea un gist privado llamado `anki-pro.json` y lo mantiene sincronizado entre dispositivos. El token se guarda solo en el navegador. También podés descargar y cargar una copia en un archivo.

Sin iniciar sesión, el progreso igual queda guardado en el navegador del dispositivo.

## Ajustes

- Cantidad de tarjetas nuevas por día (20 de entrada).
- Estudiar solo algunos artículos.
- Reiniciar el progreso.

## Agregar un mazo

Las reglas completas para armar las tarjetas (cómo deben ser las preguntas, las respuestas y el desplegable) están en [`CLAUDE.md`](CLAUDE.md). Para revisar los mazos: `node tools/check_mazos.js`.

Cada mazo es un archivo en `mazos/`. Para sumar uno:

1. Copiá `mazos/promociones.js` con otro nombre y cambiá `id`, `idp` (un prefijo corto y único, por ejemplo `"lt:"`), `title`, `sub` y `head`.
2. En `arts` va el texto de cada artículo; en `build` van las tarjetas, una por línea:

```js
add(8, "Dato", "Inc. e): ¿cuándo inhabilita la licencia por asuntos personales?", "Por más de <strong>10 días continuos</strong>.");
```

Si la tarjeta apunta a un inciso, agregalo como quinto dato (por ejemplo `"b"`, o `"7,8"` para varios): al desplegar se muestra sólo ese inciso. No lo nombres en la pregunta ni en la respuesta.

3. Agregá `<script src="mazos/nuevo.js"></script>` en `index.html` (junto a los otros mazos) y el archivo a la lista de `sw.js`.

No cambies el `idp` ni el orden de las tarjetas de un mazo ya estudiado: los identificadores salen de ahí y se perdería el progreso. Las tarjetas nuevas conviene agregarlas al final del artículo.
