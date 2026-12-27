# Plan de implementación: sitio Diseño Dental

**Meta:** sitio estático de cinco páginas, pensado primero para celular, con reservas de Google Calendar.
**Spec:** `docs/superpowers/specs/2026-12-27-sitio-diseno-dental-design.md`
**Stack:** Astro, Tailwind, Montserrat autoalojada.

## Casos a cuidar
- Dato vacío (precio, WhatsApp, dirección): nunca un enlace roto ni un dato falso.
- Enlace corto de Google Calendar: no se puede incrustar; `npm run check` avisa.
- La barra inferior no debe tapar el pie de página.
- Sin desplazamiento horizontal desde 320 px.

## Tareas
- [x] **1. Base:** `astro.config.mjs`, `src/styles/global.css`, `src/data/consultorio.ts`, `src/data/servicios.ts`, `src/layouts/Base.astro`, menú y pie de página.
- [x] **2. Páginas:** `index`, `nosotros`, `servicios`, `agendar`, `privacidad`.
- [x] **3. Comprobación:** `scripts/check.mjs` revisa enlaces internos, el enlace de reservas y lista los datos pendientes.
- [x] **4. Prueba visual:** 320, 375 y 1280 px, consola sin errores.
- [x] **5. README:** cómo editar, crear la agenda y publicar.
