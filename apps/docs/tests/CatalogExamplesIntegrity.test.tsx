import { readFileSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { isValidElement } from 'react';
import { expect, it } from 'vitest';
import { componentTitles } from '../src/app/navigation.ts';
import type { ComponentDoc } from '../src/shared/types.ts';
import { getCatalogDoc } from '../src/data/catalog/getCatalogDoc.ts';

const modules = import.meta.glob('../src/content/components/**/*Doc.tsx', { eager: true });
const pages = Object.entries(modules).map(([path, module]) => {
  const exported = Object.values(module as Record<string, unknown>).find(
    (value): value is ComponentDoc =>
      typeof value === 'object' && value !== null && 'apiRows' in value,
  );
  const page = (module as Record<string, unknown>)[basename(path, 'Doc.tsx') + 'Page'];
  const element = !exported && typeof page === 'function' ? page() : null;
  const doc = exported ?? (isValidElement<{ doc: ComponentDoc }>(element) ? element.props.doc : undefined);
  if (!doc) throw new Error(`Missing component documentation in ${path}`);
  return { path, doc };
});

it('covers every component in the documentation navigation', () => {
  expect(pages.map(({ doc }) => doc.title).sort()).toEqual(Object.values(componentTitles).sort());
});

function demoPath(path: string, name: string) {
  const page = resolve('apps/docs/tests', path);
  const imports = Array.from(readFileSync(page, 'utf8').matchAll(/from ['"]([^'"]+\.tsx)\?raw['"]/g));
  const sources = imports.filter(([, file]) => basename(file) === name + '.tsx');
  expect(sources, path + ' ' + name).toHaveLength(1);
  return resolve(dirname(page), sources[0][1]);
}

it('keeps each component page in its component directory', () => {
  for (const { path, doc } of pages) {
    expect(basename(dirname(path))).toBe(doc.title);
    expect(basename(path)).toBe(`${doc.title}Doc.tsx`);
  }
});

it.each(pages)('keeps the main API selection valid for $doc.title', ({ doc }) => {
  expect(doc.primaryProps?.length).toBeGreaterThan(0);
  expect(new Set(doc.primaryProps).size).toBe(doc.primaryProps!.length);
  const names = doc.apiRows.map(([name]) => name);
  for (const name of doc.primaryProps!) expect(names).toContain(name);
});

it.each(pages)('keeps all catalog properties available for $doc.title', ({ doc }) => {
  expect(doc.apiRows.map(([name]) => name).sort()).toEqual(
    getCatalogDoc(doc.title.toLowerCase())
      .apiRows.map(([name]) => name)
      .sort(),
  );
});

it.each(pages)('copies the complete live example source for $doc.title', ({ path, doc }) => {
  expect(doc.examples?.length).toBeGreaterThan(0);
  const ids = doc.examples!.map((example) => example.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const example of doc.examples!) {
    expect(isValidElement(example.demo)).toBe(true);
    if (!isValidElement(example.demo) || typeof example.demo.type !== 'function') {
      throw new Error(`Missing standalone demo in ${doc.title}: ${example.id}`);
    }
    const source = readFileSync(demoPath(path, example.demo.type.name), 'utf8');
    expect(example.code).toBe(source);
    expect(example.code).not.toMatch(/from ['"]\./);
  }
});
