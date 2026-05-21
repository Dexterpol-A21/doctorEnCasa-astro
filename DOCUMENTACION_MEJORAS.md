# Documentación de Mejoras y Migración a Astro: Doctor en Casa

Esta documentación detalla la estrategia de migración y las mejoras propuestas para el proyecto **Doctor en Casa**, pasando de un sitio estático HTML/JS a un proyecto moderno basado en **Astro**.

## 1. Estrategia de Migración

El objetivo es mantener el **contenido** (texto, imágenes, servicios, información de contacto) pero renovar completamente la **estructura** y el **diseño** técnico.

### ¿Por qué Astro?
*   **Rendimiento:** Astro genera HTML estático por defecto. Para un sitio informativo como este, esto garantiza tiempos de carga casi instantáneos, crucial para usuarios con conexiones móviles inestables (casos de emergencia médica).
*   **Componentización:** Nos permite dividir el sitio en piezas manejables (`Header`, `Hero`, `ServiceCard`, `Footer`).
*   **SEO:** Astro facilita la gestión de metadatos y etiquetas SEO (Open Graph, Twitter Cards, Schema.org) de forma centralizada.
*   **Escalabilidad:** Si en el futuro quieres agregar un blog de salud o un sistema de citas más complejo, Astro se integra fácilmente con React, API externas o CMS.

## 2. Mejoras Recomendadas e Implementadas

### A. Arquitectura y Código
1.  **Estructura de Directorios:**
    *   `src/components`: Componentes reutilizables UI.
    *   `src/layouts`: Plantillas base (HTML shell).
    *   `src/pages`: Rutas del sitio.
    *   `src/data`: Información separada de la vista (ej. lista de servicios, coordenadas del mapa). Esto hace que actualizar precios o zonas sea cuestión de editar un archivo JSON/JS, no el HTML.

2.  **Estilos (Tailwind CSS - Neo-Brutalismo):**
    *   **Diseño Brutalista Moderno:** Reemplazo de estilos suaves por un enfoque de alto contraste. Bordes marcados (`border-2 border-slate-900`), sombras duras (`shadow-brutal`) y colores sólidos para mejorar la legibilidad y dar un toque contemporáneo.
    *   **Tipografía de Vanguardia (Fontshare):**
        *   **Títulos:** `Cabinet Grotesk`. "Ink traps" marcados y alta personalidad. Usada en Bold/Extrabold para transmitir autoridad moderna.
        *   **Cuerpo:** `General Sans`. Racionalismo suizo, limpio y legible.
    *   **Logotipo Integrado:** Migración de los activos de marca `soloLogosinfondo.svg` y `soloLogosinfondo.png` al nuevo sistema.

3.  **Mapa Interactivo (Leaflet):**
    *   El código del mapa se encapsula en un componente `<Map />` aislado.
    *   Se carga solo cuando es necesario (Lazy loading o client:visible) para no bloquear la carga inicial de la página.

### B. Diseño y UX (Experiencia de Usuario)
1.  **Modernización Visual:**
    *   Uso de botones con estilo angular, feedback táctil inmediato (hover translation) y colores de alta visibilidad.
    *   **Paleta de Colores Documentada:**
        *   **Primario (Azul Marca):** `#005691`
        *   **Secundario (Azul Profundo):** `#004A7C`
        *   **Acento (Verde WhatsApp):** `#25D366`
        *   **Dark (Texto/Bordes):** `#0F172A`
        *   **Fondo:** Color Bends (Gradientes animados + Textura de ruido).
    *   **Cards de Servicios:** Diseño limpio con bordes definidos.
    *   **Botones de Acción (CTA):** Más prominentes y claros.

2.  **Accesibilidad:**
    *   Mejores contrastes de color.
    *   Etiquetas ARIA automáticas donde sea posible.
    *   Navegación por teclado mejorada.

### C. SEO y Marketing
1.  **Componente SEO Dedicado:** Un componente `<SEO />` que maneja todos los meta tags, canonicals y JSON-LD automáticamente.
2.  **Sitemap Estratégico:** Creación de `sitemap.xml` para indexación.
   
## 4. Sugerencia de Mapa del Sitio (Futuro)
*   **Servicios Individuales:** Páginas dedicadas por servicio (ej. `/servicios/inyecciones`) para capturar búsquedas específicas.
*   **Blog Médico:** Artículos sobre salud preventiva para atraer tráfico orgánico.
*   **Landing Pages Locales:** `/cobertura/coacalco`, `/cobertura/ecatepec` para SEO local agresivo.

## 5. Estructura del Nuevo Proyecto

```
doctorEnCasa-astro/
├── public/              # Imágenes estáticas (logos, iconos)
├── src/
│   ├── components/      # Piezas de UI (Header, Card, Map, etc.)
│   ├── layouts/         # Layout.astro (Base HTML)
│   ├── pages/           # index.astro
│   └── data/            # (Opcional) Datos de servicios y precios
├── astro.config.mjs     # Configuración de Astro
└── tailwind.config.mjs  # Configuración de diseño
```

## 4. Próximos Pasos Sugeridos

1.  **Optimización de Imágenes:** Convertir el logo y fotos a formatos modernos (`.webp`) usando la optimización automática de Astro.
2.  **Formulario de Contacto:** Agregar un formulario simple (ej. usando Formspree o Netlify Forms) además del botón de WhatsApp.
3.  **Sección de Preguntas Frecuentes (FAQ):** Agregar una sección acordeón para resolver dudas rápidas sin necesidad de contactar.
