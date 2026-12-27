// Revisa el sitio ya construido: enlaces internos, formato de los datos y qué falta por llenar.
import { existsSync, globSync, readFileSync } from 'node:fs';
import { consultorio } from '../src/data/consultorio.ts';
import { servicios } from '../src/data/servicios.ts';

const errores = [];
const paginas = globSync('dist/**/*.html');
if (paginas.length < 5) errores.push(`Se esperaban 5 páginas y hay ${paginas.length}`);

for (const pagina of paginas) {
  for (const [, ruta] of readFileSync(pagina, 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (!existsSync(`dist${ruta.endsWith('/') ? `${ruta}index.html` : ruta}`)) errores.push(`${pagina}: enlace roto ${ruta}`);
  }
}

const { reservas, whatsapp } = consultorio;
if (reservas && !reservas.startsWith('https://calendar.google.com/calendar/appointments/'))
  errores.push('reservas: usa el enlace largo de calendar.google.com, no el corto (el corto no se puede incrustar)');
if (whatsapp && !/^52\d{10}$/.test(whatsapp)) errores.push('whatsapp: debe ser 52 más 10 dígitos, sin espacios');

const pendientes = [
  ...Object.entries(consultorio).filter(([, v]) => v.length === 0).map(([k]) => k),
  ...servicios.filter((s) => !s.precio).map((s) => `precio de ${s.nombre}`),
];
if (pendientes.length) console.log(`Pendiente por llenar: ${pendientes.join(', ')}`);

if (errores.length) {
  console.error(errores.join('\n'));
  process.exit(1);
}
console.log(`Todo bien: ${paginas.length} páginas revisadas.`);
