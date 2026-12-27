// Datos generales del consultorio. Se usan en todas las páginas.
// Deja '' en lo que aún no tengas: el sitio lo oculta solo.
export const consultorio = {
  nombre: 'Diseño Dental',
  lema: 'Estética & Ortodoncia',
  ciudad: 'Tuxpan, Veracruz',
  instagram: 'https://www.instagram.com/disenodentaltuxpan/',

  // PENDIENTE. Solo números, con 52 al inicio: '527831234567'
  whatsapp: '',
  // PENDIENTE. Calle, número y colonia
  direccion: '',
  // PENDIENTE. Enlace de "Compartir" en Google Maps
  mapa: '',
  // PENDIENTE. Ejemplo: [{ dias: 'Lunes a viernes', horas: '9:00 a 18:00' }]
  horarios: [] as { dias: string; horas: string }[],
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
