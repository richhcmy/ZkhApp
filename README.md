# ZkrApp

Extensión de Chrome para personalizar [Haxball](https://www.haxball.com/play) desde el propio menú de Ajustes.

## Funciones

Se abre con el botón de **Ajustes** (engranaje) de Haxball. Añade las pestañas **ZkrApp** y **Festejos** al menú, y amplía **Video**.

- **Pelota**: color, foto, galería de pelotas (incluye balones de los Mundiales), 3D, borde y estela.
- **Jugador**: foto, gif o efectos (sombra, neón, slime, burbuja) y accesorios (gorros y gafas).
- **Cancha**: césped normal o realista, fondo de color, foto o textura, y color o textura de las líneas.
- **Marcador**: editable en tamaño y posición.
- **Porterías**: 3D, dorado y neón, adaptadas al mapa.
- **Fuentes**: aplicables al chat y a la interfaz.
- **Imagen**: grosor de líneas, color y efectos.
- **Replays**: con cámara pro.
- **Sonidos**: pase, red/poste, gol, hinchada y chat.
- **Festejos**: elige hasta 3; solo los ves tú.
- **Video**: límite o forzado de FPS (hasta 240), estirar resolución, escalado.

## Instalación (modo desarrollador)

1. Descarga el zip de la última versión desde [Releases](../../releases) y descomprímelo.
2. Abre `chrome://extensions` y activa **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y elige la carpeta donde está `manifest.json`.
4. Abre [haxball.com/play](https://www.haxball.com/play), entra a una sala y pulsa el engranaje de Ajustes.

Si ya tenías una versión anterior, quítala o pulsa **Actualizar**.

## Desarrollo

El código de la extensión está en [`extension/`](extension). No necesita compilación: edita los archivos y recarga la extensión en `chrome://extensions`.

| Archivo | Qué hace |
| --- | --- |
| `manifest.json` | Configuración de la extensión (Manifest V3) |
| `inject.js` | Se ejecuta en la página (mundo MAIN) y dibuja pelota, jugadores, porterías y cancha |
| `shared.js`, `sound.js` | Utilidades y sonidos compartidos con la página |
| `content.js`, `defaults.js`, `theme.js` | Ajustes guardados, valores por defecto y tema negro |
| `menu.js` | Menú dentro de Ajustes de Haxball |
| `background.js` | Service worker |

Para generar el zip de una versión:

```bash
./scripts/build.sh
```

## Publicar una versión

1. Sube la versión en `extension/manifest.json`.
2. Crea y sube una etiqueta: `git tag v2.1.2 && git push origin v2.1.2`.
3. GitHub Actions genera el zip y lo adjunta a la Release automáticamente.

Para publicarla en la Chrome Web Store, consulta [`PUBLISHING.md`](PUBLISHING.md).

## Privacidad

ZkrApp guarda tus ajustes solo en tu navegador y no envía datos a ningún servidor. Más detalles en [`PRIVACY.md`](PRIVACY.md).

## Aviso

Proyecto de aficionados, no afiliado a Haxball. Haxball es propiedad de su autor.

## Licencia

[MIT](LICENSE)
