import type { ImageMetadata } from 'astro';
import equipo1 from '../assets/equipo-1.jpg';
import equipo2 from '../assets/equipo-2.jpg';

// PENDIENTE: nombre, especialidad y cédula de cada persona. Lo vacío no se muestra.
export const equipo: { foto: ImageMetadata; nombre: string; especialidad: string; cedula: string }[] = [
  { foto: equipo1, nombre: '', especialidad: '', cedula: '' },
  { foto: equipo2, nombre: '', especialidad: '', cedula: '' },
];
