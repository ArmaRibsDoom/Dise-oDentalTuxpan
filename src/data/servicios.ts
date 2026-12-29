// Servicios. Para agregar uno, copia un bloque { ... } y cámbialo.
// nombre: si lo cambias, cámbialo también en src/components/Dientes.astro para conservar su dibujo.
// destacado: true lo muestra también en la página de inicio.
export const servicios = [
  {
    nombre: 'Invisalign',
    descripcion: 'Alineadores transparentes y removibles para acomodar los dientes sin brackets.',
    destacado: true,
  },
  {
    nombre: 'Brackets',
    descripcion: 'Ortodoncia fija para corregir la posición de los dientes y la mordida.',
    destacado: true,
  },
  {
    nombre: 'Carillas',
    descripcion: 'Láminas delgadas que mejoran la forma y el color de los dientes del frente.',
    destacado: true,
  },
  {
    nombre: 'Diseño de sonrisa',
    descripcion: 'Un plan a tu medida que combina los tratamientos estéticos que necesitas.',
    destacado: true,
  },
  {
    nombre: 'Valoración',
    descripcion: 'Revisión inicial para conocer tu caso y explicarte las opciones.',
    destacado: false,
  },
  {
    nombre: 'Limpieza dental',
    descripcion: 'Elimina la placa y el sarro que el cepillado no alcanza.',
    destacado: false,
  },
  {
    nombre: 'Resinas',
    descripcion: 'Restauración del color del diente para caries y fracturas pequeñas.',
    destacado: false,
  },
  {
    nombre: 'Extracciones',
    descripcion: 'Retiro de piezas dentales que ya no se pueden conservar.',
    destacado: false,
  },
  {
    nombre: 'Blanqueamiento dental',
    descripcion: 'Aclara el tono de los dientes. En la valoración vemos si es adecuado para ti.',
    destacado: false,
  },
];

// Colores que se alternan en los fondos de los servicios. En los oscuros el dibujo va en dorado para que se vea sobre los dientes.
export const fondos = [
  'bg-marino text-white [&_svg]:text-dorado',
  'bg-arena text-marino',
  'bg-noche text-white [&_svg]:text-dorado',
  'bg-dorado text-marino',
];
