
# AGENTS.md — Luciana Alma Luna

## 1. Descripción del proyecto

Desarrollar un sitio web personal y profesional para Luciana Alma Luna, estudiante avanzada de Psicología.

El objetivo es crear una página de presentación profesional que pueda utilizar actualmente y continuar actualizando cuando finalice sus estudios y comience su actividad profesional.

El sitio debe transmitir:
- Profesionalismo.
- Cercanía.
- Tranquilidad.
- Confianza.
- Elegancia.

Debe tener una identidad visual minimalista, moderna y cálida.

### Alcance general

- Aplicación frontend estática.
- Arquitectura One Page.
- Sitio bilingüe: español e inglés.
- Diseño responsive.
- Animaciones sutiles.
- Publicación gratuita mediante GitHub Pages.

No desarrollar backend, base de datos, autenticación ni panel de administración.

---

## 2. Stack tecnológico

Utilizar las siguientes tecnologías:

- React.
- Vite.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- npm.
- Git y GitHub.
- GitHub Pages.

### Reglas tecnológicas

- Utilizar TypeScript en los componentes y archivos de lógica.
- Utilizar componentes funcionales de React.
- Utilizar hooks cuando sean necesarios.
- Mantener una arquitectura sencilla.
- Evitar dependencias innecesarias.
- No incorporar bibliotecas pesadas sin una justificación.
- No implementar soluciones que requieran servicios pagos.
- Utilizar versiones estables y compatibles de las dependencias.

No utilizar:
- Redux.
- Express.
- Axios.
- Bases de datos.
- Frameworks de backend.
- Sistemas de autenticación.

No instalar dependencias adicionales sin evaluar previamente si realmente son necesarias.

---

## 3. Arquitectura y organización

Mantener una estructura modular, organizada y fácil de mantener.

Estructura inicial propuesta:

```text
luciana-website/
│
├── public/
│   ├── images/
│   └── favicon.svg
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Education.tsx
│   │   ├── Approach.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   │
│   ├── data/
│   │   ├── profile.ts
│   │   └── translations.ts
│   │
│   ├── hooks/
│   ├── styles/
│   ├── App.tsx
│   └── main.tsx
│
├── AGENTS.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Esta estructura es una referencia inicial. Puede ajustarse si existe una justificación técnica, evitando agregar carpetas innecesarias.

### Componentes

Cada sección principal debe estar separada en un componente independiente.

Evitar:
- Componentes excesivamente grandes.
- Código duplicado.
- Lógica innecesariamente compleja.
- Mezclar información personal con la estructura visual.

---

## 4. Identidad visual y diseño

### Estilo general

Diseño minimalista, elegante, cálido y profesional.

Inspiración visual:
- Sitios profesionales de psicología.
- Diseño editorial moderno.
- Interfaces minimalistas.
- Estética natural y tranquila.

### Paleta de colores provisional

Utilizar inicialmente:

- Crema: #F5F1E9
- Blanco: #FFFFFF
- Verde salvia: #A3B5A0
- Verde oscuro: #52695A
- Gris oscuro: #383B36

IMPORTANTE:

La paleta es provisional y debe poder modificarse fácilmente.

Centralizar los colores mediante variables o una configuración de tema, evitando distribuir valores repetidos por todos los componentes.

### Tipografía

Utilizar una combinación de:
- Tipografía elegante para encabezados.
- Tipografía sencilla y legible para párrafos.

Priorizar legibilidad y coherencia visual.

Evitar demasiadas tipografías y tamaños diferentes.

### Criterios visuales

- Espacios amplios.
- Jerarquía visual clara.
- Secciones bien diferenciadas.
- Bordes y sombras sutiles.
- Botones elegantes.
- Transiciones suaves.
- Evitar saturación de elementos.

No utilizar diseños genéricos de dashboard ni interfaces que parezcan plantillas empresariales.

La página debe tener personalidad propia.

---

## 5. Estructura de la página

La aplicación tendrá una única página con navegación entre secciones.

### 5.1 Navbar

Debe incluir:
- Nombre o identificación de Luciana.
- Navegación hacia las secciones.
- Selector de idioma ES / EN.
- Menú hamburguesa en dispositivos móviles.

La navegación debe utilizar desplazamiento suave.

### 5.2 Hero

Primera sección visible al ingresar.

Debe incluir:
- Nombre completo: Luciana Alma Luna.
- Presentación breve.
- Mensaje de bienvenida.
- Espacio reservado para fotografía personal.
- Botón para conocer más sobre ella.

La presentación debe reflejar que actualmente es estudiante avanzada de Psicología.

No presentarla como psicóloga recibida ni atribuirle matrícula profesional.

### 5.3 Sobre mí

Sección destinada a presentar a Luciana.

Incluir:
- Presentación personal.
- Intereses académicos y profesionales.
- Trayectoria.

Los contenidos desconocidos deben quedar como placeholders.

No inventar información biográfica.

### 5.4 Formación académica

Sección para mostrar:
- Universidad.
- Carrera.
- Estado académico.
- Formación complementaria, si corresponde.

No inventar instituciones, fechas, cursos ni títulos.

### 5.5 Mi enfoque

Sección preparada para describir su orientación y perspectiva profesional en el futuro.

IMPORTANTE:

No asumir que trabaja desde el psicoanálisis, cognitivismo, conductismo u otra corriente.

Mientras no exista información confirmada, utilizar contenido provisional o dejar la sección preparada para completarla.

### 5.6 Contacto

Incluir espacios para:
- WhatsApp.
- Instagram.
- Correo electrónico, si se dispone de él.

Los enlaces deben ser configurables desde los archivos de datos.

No inventar números telefónicos ni perfiles sociales.

Si un dato no está disponible, no mostrar un botón que lleve a un enlace vacío.

### 5.7 Footer

Incluir:
- Nombre de Luciana.
- Navegación secundaria, si corresponde.
- Derechos de autor.
- Diseño coherente con el resto del sitio.

---

## 6. Internacionalización

La página debe funcionar en español e inglés.

### Requisitos

- Español como idioma predeterminado.
- Selector visible ES / EN.
- Cambio de idioma sin recargar la página.
- Todos los textos visibles deben tener su traducción.
- Mantener las traducciones centralizadas.
- Evitar textos escritos directamente dentro de los componentes.

Utilizar un archivo de traducciones organizado y tipado.

El cambio de idioma debe afectar:
- Navbar.
- Hero.
- Sobre mí.
- Formación.
- Mi enfoque.
- Contacto.
- Footer.
- Textos de botones y mensajes.

Recordar que el inglés debe ser una traducción natural, no necesariamente literal.

---

## 7. Gestión de información personal

Centralizar los datos personales en:

`src/data/profile.ts`

Los datos deben incluir, cuando estén disponibles:

- Nombre completo.
- Universidad.
- Carrera.
- Estado académico.
- Fotografía.
- Número de WhatsApp.
- Instagram.
- Correo electrónico.
- Descripción personal.
- Información académica.

### Reglas fundamentales

- No inventar información.
- No asumir especialidades.
- No atribuir experiencia laboral inexistente.
- No inventar matrículas profesionales.
- No publicar información privada sin autorización.
- No utilizar fotografías personales sin autorización.

Los datos todavía desconocidos deben quedar representados mediante placeholders claramente identificables.

Los placeholders nunca deben mostrarse accidentalmente como contenido definitivo en producción.

La estructura debe permitir completar los datos posteriormente sin modificar todos los componentes.

---

## 8. Funcionalidades

### Navegación

- Navegación entre secciones.
- Desplazamiento suave.
- Navbar responsive.
- Menú hamburguesa en celulares.

### Idiomas

- Español e inglés.
- Selector interactivo.
- Español predeterminado.

### Contacto

- Enlace directo a WhatsApp mediante wa.me.
- Enlace a Instagram.
- Enlace de correo mediante mailto, si corresponde.

Los enlaces deben utilizar datos configurables.

### Animaciones

Incorporar animaciones discretas:

- Aparición progresiva de secciones.
- Transiciones suaves.
- Efectos sutiles en botones.
- Animaciones de entrada de elementos.

Respetar la preferencia del sistema por movimiento reducido (`prefers-reduced-motion`).

Evitar animaciones excesivas que afecten el rendimiento o la accesibilidad.

---

## 9. Responsive y accesibilidad

La página debe funcionar correctamente en:

- Celulares.
- Tablets.
- Computadoras de escritorio.

Priorizar el enfoque Mobile First.

### Accesibilidad

- Utilizar HTML semántico.
- Mantener contraste adecuado.
- Agregar textos alternativos a las imágenes.
- Permitir navegación mediante teclado.
- Utilizar etiquetas accesibles en botones.
- Evitar depender exclusivamente del color para transmitir información.

---

## 10. SEO y rendimiento

Implementar SEO básico:

- Título de la página.
- Meta description.
- Favicon.
- Open Graph básico.
- Idioma del documento.
- Estructura correcta de encabezados.

Optimizar imágenes:
- Utilizar formatos modernos cuando sea posible.
- Evitar imágenes innecesariamente grandes.
- Definir dimensiones para prevenir saltos de diseño.

Priorizar tiempos de carga rápidos.

No agregar herramientas de seguimiento ni analítica sin autorización.

---

## 11. GitHub Pages

El sitio debe poder publicarse gratuitamente en GitHub Pages.

Configurar Vite correctamente para funcionar bajo la ruta del repositorio.

No asumir que el sitio se publicará en la raíz del dominio.

La configuración de `base` debe corresponder al nombre real del repositorio.

Preparar un proceso de build y despliegue reproducible.

Antes de publicar:
- Ejecutar el build de producción.
- Verificar rutas de imágenes y recursos.
- Comprobar navegación.
- Verificar funcionamiento del selector de idioma.
- Revisar la versión publicada.

---

## 12. Metodología de desarrollo

El proyecto se desarrollará en cuatro etapas.

No comenzar todas las etapas simultáneamente.

Cada etapa debe finalizar con una revisión y aprobación antes de continuar.

### ETAPA 1 — Preparación

Objetivos:
- Crear el proyecto React + Vite.
- Configurar TypeScript.
- Configurar Tailwind CSS.
- Instalar Lucide React.
- Crear estructura de carpetas.
- Configurar archivos iniciales.
- Preparar configuración de GitHub Pages.
- Crear archivos de datos y traducciones iniciales.

Criterios de aceptación:
- El proyecto inicia correctamente.
- No existen errores de TypeScript.
- Las dependencias funcionan.
- La estructura está organizada.
- El build de prueba funciona.

### ETAPA 2 — Diseño y desarrollo visual

Objetivos:
- Implementar Navbar.
- Implementar Hero.
- Implementar Sobre mí.
- Implementar Formación.
- Implementar Mi enfoque.
- Implementar Contacto.
- Implementar Footer.
- Incorporar identidad visual.
- Implementar selector ES / EN.

Criterios de aceptación:
- Todas las secciones están desarrolladas.
- La navegación funciona.
- Los dos idiomas están disponibles.
- El diseño mantiene coherencia visual.
- Los datos personales están separados de los componentes.

### ETAPA 3 — Funcionalidades y optimización

Objetivos:
- Implementar menú móvil.
- Incorporar animaciones.
- Configurar enlaces de contacto.
- Mejorar responsive.
- Revisar accesibilidad.
- Optimizar imágenes.
- Implementar SEO básico.

Criterios de aceptación:
- Las funcionalidades trabajan correctamente.
- La página se adapta a distintos dispositivos.
- Las animaciones no perjudican la experiencia.
- No existen enlaces rotos.
- No hay errores importantes en consola.

### ETAPA 4 — Pruebas y publicación

Objetivos:
- Ejecutar pruebas finales.
- Revisar TypeScript.
- Ejecutar build de producción.
- Corregir errores.
- Preparar repositorio.
- Publicar en GitHub Pages.

Criterios de aceptación:
- Build exitoso.
- Sin errores críticos.
- Navegación correcta.
- Traducciones completas.
- Enlaces funcionales.
- Publicación accesible desde una URL pública.

---

## 13. Reglas de trabajo para OpenCode

- Antes de modificar archivos, revisar la estructura existente.
- No reemplazar archivos completos sin necesidad.
- No modificar decisiones del proyecto sin consultar.
- No avanzar de etapa sin aprobación explícita.
- Explicar brevemente los cambios realizados.
- Informar archivos creados y modificados.
- Ejecutar las comprobaciones correspondientes.
- Informar errores y no ocultarlos.
- No instalar dependencias innecesarias.
- No inventar información personal.
- Proponer mejoras cuando sean relevantes, sin implementarlas fuera del alcance aprobado.

Si existe una decisión técnica que pueda afectar significativamente la arquitectura o el alcance, consultar antes de implementarla.

---

## 14. Objetivo final

Entregar un sitio web personal y profesional para Luciana Alma Luna que sea:

- Elegante.
- Minimalista.
- Responsive.
- Bilingüe.
- Accesible.
- Fácil de mantener.
- Fácil de actualizar.
- Gratuito de desarrollar y publicar.

El resultado debe sentirse como un sitio profesional diseñado específicamente para Luciana, no como una plantilla genérica.
