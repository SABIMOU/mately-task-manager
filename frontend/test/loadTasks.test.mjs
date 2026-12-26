import assert from 'node:assert/strict';
import { test } from 'node:test';
import { chargerSuite } from '../src/utils/loadTasks.mjs';

test('toutes les pages sont lues, dans l’ordre', async () => {
  const pages = {
    debut: { tasks: [1, 2], cursor: 'a', hasMore: true },
    a: { tasks: [3, 4], cursor: 'b', hasMore: true },
    b: { tasks: [], cursor: 'b', hasMore: false },
  };
  const recues = await chargerSuite(async (c) => pages[c ?? 'debut'], null);
  assert.deepEqual(recues, { tasks: [1, 2, 3, 4], cursor: 'b' });
});

test('sans nouveauté, la position est conservée', async () => {
  const recues = await chargerSuite(async () => ({ tasks: [], cursor: null, hasMore: false }), 'x');
  assert.deepEqual(recues, { tasks: [], cursor: 'x' });
});
