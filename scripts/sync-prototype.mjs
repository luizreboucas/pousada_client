import { readFile, writeFile, mkdir } from 'node:fs/promises';

const html = await readFile(new URL('../recepcao.html', import.meta.url), 'utf8');
const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((match) => match[1]).join('\n');
const iconSource = html.match(/const ICONS=\{([\s\S]*?)\};/)?.[1];
if (!styles || !iconSource) throw new Error('Não foi possível extrair os estilos e ícones do protótipo.');
const icons = Object.fromEntries([...iconSource.matchAll(/(\w+):'([^']*)'/g)].map((match) => [match[1], match[2]]));
await mkdir(new URL('../src/styles/', import.meta.url), { recursive: true });
await mkdir(new URL('../src/assets/', import.meta.url), { recursive: true });
await writeFile(new URL('../src/styles/prototype.css', import.meta.url), `/* Estilos extraídos literalmente de recepcao.html. Execute node scripts/sync-prototype.mjs para atualizar. */\n${styles}\n`);
await writeFile(new URL('../src/assets/icons.ts', import.meta.url), `// Traçados SVG originais do protótipo aprovado.\nexport const icons = ${JSON.stringify(icons, null, 2)} as const;\n`);
console.log(`Extraídos ${styles.length} caracteres CSS e ${Object.keys(icons).length} ícones.`);
