import { catalog, readScholarship } from '../lib/scholarship-reader.mjs';

const query = process.argv.slice(2).join(' ').toLowerCase().trim();
const matches = catalog.programs.filter(p => query && [p.name, p.provider, p.url].some(s => s.toLowerCase().includes(query)));
if (matches.length !== 1) {
  console.error('Informe o nome, a instituição ou o endereço de um programa específico.');
  console.error((matches.length ? matches : catalog.programs).map(p => p.name).join('\n'));
  process.exitCode = 1;
} else {
  const read = await readScholarship(matches[0]);
  console.log(JSON.stringify(read, null, 2));
  if (read.missing.length) process.exitCode = 2;
}
