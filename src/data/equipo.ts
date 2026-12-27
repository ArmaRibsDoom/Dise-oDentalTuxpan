import type { ImageMetadata } from 'astro';
import recepcion from '../assets/recepcion.jpg';
import ortodoncia from '../assets/ortodoncia.jpg';

// PENDIENTE: nombre, especialidad y cédula de cada persona. Lo vacío no se muestra.
export const equipo: { foto: ImageMetadata; nombre: string; especialidad: string; cedula: string }[] = [
  { foto: recepcion, nombre: '', especialidad: '', cedula: '' },
  { foto: ortodoncia, nombre: '', especialidad: '', cedula: '' },
];
