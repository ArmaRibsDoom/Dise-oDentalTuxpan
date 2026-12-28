// Datos generales del consultorio. Se usan en todas las páginas.
// Deja '' en lo que aún no tengas: el sitio lo oculta solo.
export const consultorio = {
  nombre: 'Diseño Dental',
  lema: 'Estética & Ortodoncia',
  ciudad: 'Tuxpan, Veracruz',
  instagram: 'https://www.instagram.com/disenodentaltuxpan/',

  // Solo números, con 52 al inicio
  whatsapp: '527831350394',
  // Calle, número y colonia
  direccion: 'Galeana #5 A, Zona Centro',
  // Enlace de Google Maps
  mapa: 'https://www.google.com/maps/search/?api=1&query=Galeana%205%20A%2C%20Zona%20Centro%2C%20Tuxpan%20de%20Rodr%C3%ADguez%20Cano%2C%20Veracruz',
  horarios: [
    { dias: 'Lunes a viernes', horas: '10:00 a 14:00 y 16:00 a 20:00' },
    { dias: 'Sábado', horas: '10:00 a 15:00' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  // PENDIENTE. Nombre y correo de quien responde por los datos personales (aviso de privacidad)
  responsable: '',
  correo: '',

  // PENDIENTE. Página de reservas de Google Calendar. El README explica cómo obtenerla.
  // Empieza con https://calendar.google.com/calendar/appointments/schedules/
  reservas: '',
};

export const enlaceWhatsapp = consultorio.whatsapp
  ? `https://wa.me/${consultorio.whatsapp}?text=${encodeURIComponent('Hola, tengo una duda sobre sus servicios.')}`
  : '';
