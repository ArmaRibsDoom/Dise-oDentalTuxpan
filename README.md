# Diseño Dental: sitio web

Astro + Tailwind. Sitio estático, sin base de datos.

## Usarlo en tu computadora
```
npm install
npm run dev      # abre http://localhost:4321
npm run check    # construye, revisa enlaces y lista los datos que faltan
```

## Dónde cambiar cada cosa
| Quiero cambiar | Archivo |
|---|---|
| Teléfono, dirección, horarios, enlace de citas | `src/data/consultorio.ts` |
| Servicios y precios | `src/data/servicios.ts` |
| Personas del equipo | `src/data/equipo.ts` |
| Colores y tipografía | `src/styles/global.css` |
| Dibujos de dientes de cada tratamiento | `src/components/Dientes.astro` |
| Animaciones | final de `src/styles/global.css` |
| Fotos y logo | `src/assets/` (reemplaza el archivo con el mismo nombre) |
| Textos de una página | `src/pages/` |

## Conectar Google Calendar
Hazlo con la cuenta de Google del consultorio, desde una computadora:

1. En [Google Calendar](https://calendar.google.com): **Crear > Agenda de citas**.
2. Pon duración, días y horarios disponibles, y guarda.
3. Abre la agenda, elige **Compartir** y la opción para insertarla en un sitio web.
4. Del código que te da, copia solo la dirección que empieza con `https://calendar.google.com/calendar/appointments/schedules/`. El enlace corto `calendar.app.google` no sirve para incrustar.
5. Pégala en `reservas` dentro de `src/data/consultorio.ts`.

Mientras esté vacío, la página de citas manda a WhatsApp o, si tampoco hay, a Instagram.

## Publicar gratis
El sitio se publica solo en GitHub Pages con cada cambio que subas a `main` (`.github/workflows/pages.yml`):
https://armaribsdoom.github.io/Dise-oDentalTuxpan/

Una sola vez, en GitHub: **Settings > Pages > Source: GitHub Actions**. Con la cuenta gratuita, el repositorio debe ser público.

## Antes de publicar
- Llena lo que `npm run check` marque como pendiente y los nombres en `equipo.ts`.
- Cambia las fotos: las actuales son capturas pequeñas de Instagram.
- Que el consultorio revise los servicios y el aviso de privacidad, que es un borrador.
