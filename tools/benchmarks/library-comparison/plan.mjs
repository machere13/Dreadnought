import { cases } from '../protocol/cases.mjs';

const libraries = ['radix-ui', 'shadcn-ui', 'mui', 'antd'];

export const schedule = [1, 2, 3].flatMap((repeat) =>
  cases.flatMap(({ id, title, mode, task, fixture, checks }, index) =>
    libraries.map((_, offset) => {
      const library = libraries[(index + repeat - 1 + offset) % libraries.length];
      const first = (index + repeat + libraries.indexOf(library)) % 2 === 1;
      return {
        pair: `${library}.${id}.${repeat}`,
        library,
        repeat,
        caseId: id,
        title,
        mode,
        task,
        fixture,
        order: first ? [library, 'dreadnought'] : ['dreadnought', library],
        checks: {
          ...checks,
          public: 'Use only the assigned library, its frozen dependencies and permitted React, CSS and browser APIs. No private imports or copied target solutions.',
        },
      };
    }),
  ),
);
