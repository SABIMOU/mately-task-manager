// Demande une base MongoDB. Les tests n'écrivent que dans la base « mately-tests ».
process.env.SIMULATION_DELAY_MS = '10';

const assert = require('node:assert/strict');
const { after, before, beforeEach, test } = require('node:test');
const mongoose = require('mongoose');
const app = require('../src/app');
const Task = require('../src/models/Task');

let serveur;
let base;

const lire = async (chemin) => {
  const reponse = await fetch(base + chemin);
  return { code: reponse.status, corps: await reponse.json() };
};
const envoyer = async (chemin, contenu) => {
  const reponse = await fetch(base + chemin, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof contenu === 'string' ? contenu : JSON.stringify(contenu),
  });
  return { code: reponse.status, corps: await reponse.json() };
};

before(async () => {
  await mongoose.connect(process.env.MONGODB_TEST_URI || 'mongodb://127.0.0.1:27017', {
    dbName: 'mately-tests',
    serverSelectionTimeoutMS: 5000,
  });
  await Task.init();
  serveur = app.listen(0);
  base = `http://127.0.0.1:${serveur.address().port}`;
});
beforeEach(() => Task.deleteMany({}));
after(async () => {
  serveur?.close();
  await mongoose.disconnect();
});

test('une tâche créée est ensuite listée', async () => {
  const { code, corps } = await envoyer('/api/tasks', { title: '  Écrire les tests ' });
  assert.equal(code, 201);
  assert.equal(corps.task.title, 'Écrire les tests');
  assert.equal(corps.task.status, 'todo');
  assert.equal((await lire('/api/tasks')).corps.tasks[0]._id, corps.task._id);
});

test('les données invalides sont refusées avec un code 400', async () => {
  for (const contenu of [{}, { title: '  ' }, { title: 12 }, { title: 'a'.repeat(201) }, { title: 'a', status: 'perdu' }, '{oups']) {
    assert.equal((await envoyer('/api/tasks', contenu)).code, 400);
  }
  assert.equal((await lire('/api/tasks?after=hier')).code, 400);
  assert.equal((await lire('/api/tasks?cursor=hier_x')).code, 400);
  assert.equal(await Task.countDocuments(), 0);
});

test('le curseur ne saute ni ne répète des tâches créées à la même milliseconde', async () => {
  const createdAt = new Date();
  await Task.insertMany(Array.from({ length: 45 }, (_, i) => ({ title: `Tâche ${i}`, createdAt })));

  const recues = [];
  const tailles = [];
  let cursor = '';
  let suite = true;
  while (suite) {
    const { corps } = await lire(`/api/tasks?cursor=${encodeURIComponent(cursor)}`);
    recues.push(...corps.tasks.map((t) => t._id));
    tailles.push(corps.count);
    cursor = corps.cursor;
    suite = corps.hasMore;
  }
  assert.deepEqual(tailles, [20, 20, 5]);
  assert.equal(new Set(recues).size, 45);

  const { corps } = await lire(`/api/tasks?cursor=${encodeURIComponent(cursor)}`);
  assert.equal(corps.count, 0);
  assert.equal(corps.cursor, cursor);
});

test('after ne renvoie que les tâches plus récentes', async () => {
  await Task.create({ title: 'Ancienne', createdAt: new Date('2026-01-01') });
  await Task.create({ title: 'Récente', createdAt: new Date('2026-02-01') });
  const { corps } = await lire('/api/tasks?after=2026-01-15');
  assert.deepEqual(corps.tasks.map((t) => t.title), ['Récente']);
});

test('la simulation crée dix tâches et ne se lance pas deux fois', async () => {
  assert.equal((await envoyer('/api/simulate', {})).code, 202);
  assert.equal((await envoyer('/api/simulate', {})).code, 409);
  for (let i = 0; i < 100 && await Task.countDocuments() < 10; i += 1) {
    await new Promise((suite) => { setTimeout(suite, 20); });
  }
  assert.equal(await Task.countDocuments(), 10);
});

test('une adresse inconnue donne un code 404 en JSON', async () => {
  assert.equal((await lire('/api/rien')).code, 404);
});
