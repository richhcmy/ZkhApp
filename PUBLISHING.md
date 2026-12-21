# Cómo publicar ZkrApp

## 1. Subir el código a GitHub

```bash
cd zkrapp            # la carpeta de este repositorio
git init
git add .
git commit -m "ZkrApp v2.1.2"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/zkrapp.git
git push -u origin main
```

Antes, crea en GitHub un repositorio vacío llamado `zkrapp` (sin README ni licencia).
Cambia `TU_NOMBRE` en `LICENSE` por tu nombre.

## 2. Crear una Release con el zip

```bash
git tag v2.1.2
git push origin v2.1.2
```

El workflow `.github/workflows/release.yml` crea `ZkrApp-v2.1.2.zip` y lo adjunta a la Release.

## 3. Publicar en la Chrome Web Store (opcional)

1. Crea una cuenta en el [Panel de desarrollador](https://chrome.google.com/webstore/devconsole) (pago único de 5 USD).
2. Pulsa **Nuevo elemento** y sube el zip (`./scripts/build.sh` lo deja en `dist/`).
3. Rellena la ficha: descripción, capturas (1280x800), icono 128x128 y categoría.
4. En **Privacidad**, indica que no recopilas datos y enlaza a `PRIVACY.md` publicado en GitHub.
5. Justifica los permisos:
   - `storage` / `unlimitedStorage`: guardar tus ajustes e imágenes en el navegador.
   - Acceso a `haxball.com`: la extensión solo funciona en esa web.
6. Envía a revisión. Suele tardar de unos días a un par de semanas.

Para actualizar: sube la versión en `manifest.json`, genera un nuevo zip y súbelo en la pestaña **Paquete**.
