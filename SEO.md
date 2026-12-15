SEO y vistas previas de Humanitas IC
==================================

La página incluye descripción, Open Graph, Twitter Card, datos estructurados de la organización y una imagen de marca de 1200 × 630 para compartir.

Antes de publicar o compartir, configura la URL pública real desde la carpeta del proyecto:

```powershell
node scripts/configure-seo.mjs https://humanitasic.cl/
```

El comando ya usa el dominio definitivo. Actualiza canonical, og:url, las imágenes con URL absoluta, los datos estructurados, robots.txt y sitemap.xml, y puede repetirse si cambia el dominio. Ejecutarlo sin URL solo prepara una versión local: no usar ese modo para producción.

No se necesita Node en el alojamiento: los archivos generados son estáticos. Publica los archivos actualizados junto con assets y .nojekyll.

Después de publicar, verifica que la imagen assets/img/social/humanitas-compartir.png abra desde Internet. Prueba el enlace en WhatsApp y en el depurador de Meta (https://developers.facebook.com/tools/debug/). Las plataformas pueden conservar vistas previas en caché; los cambios no siempre se muestran inmediatamente. No se puede validar la vista previa real desde un archivo local.

El dominio definitivo es `humanitasic.cl` y el archivo CNAME ya está configurado. Después de publicar, registra el sitio en Google Search Console y envía `https://humanitasic.cl/sitemap.xml`.

Las páginas de ejemplo starter-page.html, portfolio-details.html y service-details.html llevan noindex para que no compitan con Humanitas. No se inventaron correo, teléfono, dirección, redes sociales ni reseñas.
