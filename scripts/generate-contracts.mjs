import openapiTS, { astToString } from 'openapi-typescript';
import ts from 'typescript';
import { mkdir, writeFile } from 'node:fs/promises';

const input = new URL('../referencias/backend/docs/postman/backend.openapi.json', import.meta.url);
const ast = await openapiTS(input, {
  transform(_schema, metadata) {
    // A propriedade recursiva inline gerada pelo Pydantic produz TS2502. Manter a
    // semântica JSON original por meio de um alias recursivo nomeado do TypeScript.
    if (metadata.path === '#/components/schemas/JsonValue') return ts.factory.createTypeReferenceNode('JsonValue');
  },
});
const jsonValue = 'export type JsonValue = null | boolean | number | string | JsonValue[] | { [key: string]: JsonValue };\n\n';
await mkdir(new URL('../src/api/contracts/', import.meta.url), { recursive: true });
await writeFile(new URL('../src/api/contracts/generated.ts', import.meta.url), `// Gerado por npm run contracts:generate. Não editar manualmente.\n${jsonValue}${astToString(ast)}`);
console.log('Contratos gerados do snapshot OpenAPI; JsonValue preservado como alias recursivo.');
