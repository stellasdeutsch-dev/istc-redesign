import path from 'node:path';
// test records: slugs like "test-pagination-1" or "Test999", titles starting with "Test" ("Test_Timur").
// Real projects that merely contain the word ("Semipalatinsk test site", "intestinal") are kept.
// Duplicates with a "-2" slug are removed later in extract.mjs, only when the same title exists without it.
export const isTest = (p, title = '') => /\/test[-_]?(pagination|\d)/i.test(p) || /^test[_\s]/i.test(title.trim());
export const fileFor = (p) => path.join(path.resolve('data/raw'), (p === '/' ? 'index' : p.replace(/^\/|\/$/g, '').replace(/[\/?=&]/g, '__')) + '.html');

