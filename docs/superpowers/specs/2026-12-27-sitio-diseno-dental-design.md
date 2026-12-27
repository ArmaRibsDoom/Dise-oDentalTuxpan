# Sitio web Diseño Dental: diseño aprobado

**Para qué:** que un paciente, casi siempre desde el celular, conozca el consultorio, vea servicios y costos, y agende su valoración.

**Límites:** todo gratis; fácil de modificar; datos en un solo lugar.

## Enfoques de citas
- **Google Calendar (elegido por Armando):** horarios libres reales, la cita cae en el calendario. Una sola página de reservas en cuenta personal.
- WhatsApp: muy simple, pero alguien debe contestar y anotar. Queda solo como botón para dudas.
- Cal.com: más personalizable, pero es otra cuenta que administrar.

## Decidido
- Astro + Tailwind, sitio estático, GitHub y Cloudflare Pages.
- Páginas: Inicio, Quiénes somos, Servicios (con costos), Agendar y Aviso de privacidad.
- Azul marino, blanco y dorado/arena, tomados de su logo e Instagram.
- En celular, el botón de agendar siempre está visible abajo.

## Decisiones mías
- La barra inferior del celular también es el menú, así no hace falta menú desplegable ni JavaScript.
- Lo que aún no se sabe (precios, teléfono, dirección) queda vacío y el sitio lo oculta o muestra "Consultar precio". No se inventan datos.
- No se usan fotos clínicas de pacientes sin su permiso.

## Fuera de alcance
Panel de administración, blog, pagos en línea y sistema de citas propio.
