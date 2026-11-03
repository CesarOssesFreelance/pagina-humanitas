SEO y vistas previas de Humanitas IC
==================================

La página incluye descripción, Open Graph, Twitter Card, datos estructurados de la organización y una imagen de marca de 1200 × 630 para compartir.

Antes de publicar o compartir, configura la URL pública real desde la carpeta del proyecto:

```powershell
node scripts/configure-seo.mjs https://TU-USUARIO.github.io/TU-REPOSITORIO/
```

Sustituye la URL del ejemplo por la real. También puedes usar directamente el dominio definitivo cuando exista. El comando actualiza canonical, og:url, las imágenes con URL absoluta, los datos estructurados, robots.txt y sitemap.xml. Acepta el subdirectorio de GitHub Pages y se puede repetir cuando cambie el dominio. Ejecutarlo sin URL solo prepara la versión local: no usar ese modo después de configurar producción.

No se necesita Node en el alojamiento: los archivos generados son estáticos. Publica los archivos actualizados junto con assets y .nojekyll.

Después de publicar, verifica que la imagen assets/img/social/humanitas-compartir.png abra desde Internet. Prueba el enlace en WhatsApp y en el depurador de Meta (https://developers.facebook.com/tools/debug/). Las plataformas pueden conservar vistas previas en caché; los cambios no siempre se muestran inmediatamente. No se puede validar la vista previa real desde un archivo local.

Cuando el dominio definitivo esté activo, vuelve a ejecutar el comando, configura el dominio en GitHub Pages y registra el sitio en Google Search Console para enviar sitemap.xml. No se ha creado un CNAME porque todavía no existe dominio confirmado.

Las páginas de ejemplo starter-page.html, portfolio-details.html y service-details.html llevan noindex para que no compitan con Humanitas. No se inventaron correo, teléfono, dirección, redes sociales ni reseñas.
