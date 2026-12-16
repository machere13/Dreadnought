import { readFileSync } from 'node:fs';

/** @typedef {{ kind: string, id: string, name: string, states: string[], docsUrl: string }} Entry */
/** @type {Entry[]} */
const entries = JSON.parse(readFileSync('../../tools/catalog/dist/catalog.json', 'utf8')).entries;

export const count = entries.filter((entry) => entry.kind === 'component').length;
const example = entries.find((entry) => entry.id === 'component:switch');
if (!example) throw new Error('Missing component:switch in the documentation catalog');
const { id, name, states, docsUrl } = example;
export const snippet = JSON.stringify({ id, name, states, docsUrl }, null, 2);
