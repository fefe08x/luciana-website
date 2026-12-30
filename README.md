# Luciana Alma Luna — Sitio personal y profesional

Sitio One Page bilingüe (ES/EN) para Luciana Alma Luna, estudiante avanzada de Psicología. Construido con React, Vite, TypeScript, Tailwind CSS y Lucide React, y preparado para publicarse gratis en GitHub Pages.

La especificación completa del proyecto está en [`AGENTS.md`](./AGENTS.md). Este documento reúne las instrucciones prácticas de desarrollo, contenido pendiente y publicación.

## Requisitos

- Node.js `22.12+` (el workflow usa Node 22; Vite 8 también admite Node `20.19+`).
- npm (el proyecto incluye `package-lock.json`).

## Desarrollo local

```bash
npm ci
npm run dev
```

Vite sirve el sitio en `http://localhost:5173/luciana-website/`.

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente. |
| `npm run typecheck` | Verificación de TypeScript (`tsc -b`). |
| `npm run build` | Typecheck + build de producción en `dist/`. |
| `npm run preview` | Sirve el build de `dist/` en `http://localhost:4173/luciana-website/`. |

En Windows, si `npm` está bloqueado por la política de PowerShell, usar `npm.cmd`.

## Variables de entorno

No se necesitan secretos. Las variables son opcionales en local y las configura automáticamente el workflow de GitHub Pages.

| Variable | Uso | Valor por defecto si falta |
| --- | --- | --- |
| `VITE_BASE_PATH` | Ruta pública donde se sirve el sitio. En un project site de GitHub Pages debe coincidir con el nombre del repositorio. | `/luciana-website/` |
| `VITE_SITE_URL` | URL pública absoluta, incluyendo la ruta base. Se usa para `canonical`, `og:url`, `sitemap.xml` y la línea `Sitemap` de `robots.txt`. | Sin valor: no se genera `sitemap.xml` y el canonical se resuelve en el navegador. |

Referencia: [`.env.example`](./.env.example). Para pruebas locales, crear `.env.local` (ignorado por Git) solo si hace falta sobrescribir valores; no usar el dominio de ejemplo en producción.

```dotenv
VITE_BASE_PATH=/luciana-website/
VITE_SITE_URL=https://usuario.github.io/luciana-website/
```

`VITE_BASE_PATH` se normaliza con barras inicial y final. `VITE_SITE_URL` debe ser una URL `http(s)` completa terminada en `/`; el plugin de Vite la normaliza, inyecta `canonical` y `og:url` en el HTML generado, y emite `robots.txt` y `sitemap.xml`. Si la URL no es válida, el build avisa y omite esos recursos absolutos.

## Build de producción

```bash
npm run typecheck
npm run build
npm run preview
```

El resultado queda en `dist/` (ignorado por Git) e incluye `index.html`, `favicon.svg`, `robots.txt`, los assets con hash en `assets/` y, cuando `VITE_SITE_URL` está definida, `sitemap.xml`.

Para simular un build de producción localmente, crear `.env.local` con la URL y la ruta base reales antes de ejecutar `npm run build`. El valor de `VITE_SITE_URL` debe incluir la ruta base del repositorio para que canonical, Open Graph y sitemap coincidan.

## Contenido actual y pendientes

Los datos personales se centralizan en [`src/data/profile.ts`](./src/data/profile.ts). Los valores `PENDING` no se muestran literalmente: activan los avisos provisionales del sitio. Los textos de interfaz y los metadatos están en [`src/data/translations.ts`](./src/data/translations.ts).

La fotografía del Hero ya está integrada desde `public/images/luciana.jpg` (JPG, 1200×1600 px). Si se reemplaza, conviene mantener una proporción vertical similar; el encuadre se ajusta en `src/components/Hero.tsx` y el texto alternativo en `translations.hero.photoAlt`.

### Contenido confirmado ya integrado

- Nombre completo y situación académica: estudiante avanzada de Psicología.
- Formación: Universidad de Buenos Aires (UBA), Licenciatura en Psicología / Psychology (undergraduate degree).
- Experiencia: Acompañante terapéutica / Therapeutic Support Worker en escuela primaria, Caballito, Ciudad Autónoma de Buenos Aires. Se muestra dentro de «Sobre mí».
- Contacto: WhatsApp, correo electrónico y LinkedIn cargados en `profile.contact`. Instagram permanece oculto hasta confirmar el usuario.
- Fotografía, identidad visual, navegación, bilingüismo ES/EN y accesibilidad.

### Datos pendientes

| Dato / recurso | Dónde completarlo | Formato / observaciones |
| --- | --- | --- |
| Biografía personal e intereses | `profile.about` | Lista de párrafos `{ es, en }`. Revisar el texto con Luciana antes de publicar. |
| Mi enfoque | `profile.approach` | Texto `{ es, en }`. No atribuir una corriente psicológica sin confirmación. |
| Año de cursada | — | Pendiente de confirmación. No existe un campo en `profile.academic`; agregarlo solo cuando el dato esté confirmado. |
| Formación complementaria | `profile.academic.complementaryTraining` | Lista de `{ es, en }`. |
| Institución de la experiencia | `profile.experience[0].institution` | `{ es, en }`. Se muestra dentro de «Sobre mí» cuando esté cargada. |
| Período de la experiencia | `profile.experience[0].period` | `{ es, en }`. Se muestra dentro de «Sobre mí» cuando esté cargado. |
| Funciones y responsabilidades | `profile.experience[0].responsibilities` | Lista de `{ es, en }`. Se muestra dentro de «Sobre mí» cuando esté cargada. |
| Instagram | `profile.contact.instagram` | Usuario sin `@`. El canal no se muestra mientras siga `PENDING`. |
| Introducción del Hero | `translations.hero.intro` | Texto provisional actual; reemplazar por la versión aprobada en ambos idiomas. |
| Textos ES/EN y metadatos | `src/data/translations.ts` | Revisar `hero`, `meta`, títulos de secciones y el inglés definitivo. |
| Metadatos estáticos de respaldo | `index.html` | Mantener `title`, `description`, Open Graph y Twitter sincronizados con `translations.meta` si cambia el nombre o la presentación. |
| Imagen para redes sociales | `public/images/og-image.jpg` (a crear) | 1200×630 px, JPG/PNG optimizado. Al incorporarla, agregar en `index.html` las etiquetas absolutas `og:image`, `og:image:alt`, `og:image:width`, `og:image:height` y `twitter:image`; cambiar `twitter:card` a `summary_large_image`. Las etiquetas se omitieron intencionalmente porque todavía no existe una imagen autorizada. Los crawlers sociales no ejecutan JavaScript, por lo que la URL absoluta debe quedar en el HTML. |

Al completar los datos:

1. No dejar `PENDING` en campos que se quieran publicar; un campo vacío o `PENDING` vuelve al estado provisional.
2. Revisar que el contenido en inglés sea natural y esté completo en `profile.ts` y `translations.ts`.
3. Si cambia el nombre, el título profesional o la presentación, actualizar también los valores iniciales de `index.html`.
4. Ejecutar `npm run typecheck` y `npm run build`, y revisar `npm run preview` en móvil y escritorio.
5. Verificar que no queden datos privados sin autorización ni enlaces de contacto inválidos.

## Publicación futura en GitHub Pages

El repositorio remoto todavía no está creado. Cuando los datos definitivos estén cargados y aprobados, seguir estos pasos.

### 1. Crear el repositorio

Crear en GitHub un repositorio vacío (sin README, `.gitignore` ni licencia) llamado, por ejemplo, `luciana-website`. El nombre del repositorio determina la ruta base del project site.

### 2. Conectar el repositorio local y subir `main`

Con autorización previa para hacer commit y push:

```bash
git add -A
git commit -m "feat: complete personal website"
git remote add origin https://github.com/<usuario>/luciana-website.git
git branch -M main
git push -u origin main
```

No subir `.env`, `.env.local`, `dist/` ni `node_modules/`: ya están excluidos en `.gitignore`.

### 3. Activar GitHub Pages con GitHub Actions

En el repositorio: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

El workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) se ejecuta automáticamente al hacer push a `main` o manualmente desde **Actions → Deploy to GitHub Pages → Run workflow**. Sus pasos son:

- `npm ci` con Node 22.
- `npm run build` con:
  - `VITE_BASE_PATH=/<nombre-del-repositorio>/`
  - `VITE_SITE_URL=https://<owner>.github.io/<nombre-del-repositorio>/`
- Publicación de `dist/` con las acciones oficiales de GitHub Pages y permisos `pages: write` e `id-token: write`.

Si la URL real difiere del fallback (por ejemplo, un dominio propio), crear la variable de repositorio `VITE_SITE_URL` en **Settings → Secrets and variables → Actions → Variables**. El workflow la prioriza sobre el fallback. Para un sitio de usuario (`<usuario>.github.io`) o un dominio propio también hay que ajustar `VITE_BASE_PATH` en el workflow, porque en esos casos el sitio no vive bajo `/<repositorio>/`.

### 4. Verificar la publicación

1. Confirmar que el job **Deploy to GitHub Pages** terminó en verde y abrir la URL que muestra el environment `github-pages`.
2. Comprobar que cargan estilos, fuentes, favicon y scripts (sin 404 en la pestaña Network).
3. Navegar por Hero, Sobre mí, Formación, Mi enfoque y Contacto; probar los enlaces del navbar, footer y botones.
4. Probar el selector ES/EN, la persistencia al recargar y el menú móvil en un dispositivo real.
5. Verificar en el HTML público `lang`, `title`, `description`, `canonical`, Open Graph, Twitter Cards y `robots.txt`; abrir `https://<owner>.github.io/<repo>/sitemap.xml` si se configuró `VITE_SITE_URL`.
6. Revisar la consola del navegador y confirmar que no haya errores.

## Estado técnico

- No hay backend, base de datos, autenticación ni analítica.
- No se requiere ninguna dependencia adicional para publicar.
- El proyecto está preparado para GitHub Pages; la publicación efectiva se hará cuando se incorporen los datos definitivos y se cree el repositorio remoto.
