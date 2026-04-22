const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('albums index and detail render for authenticated user', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });
  const index = await agent.get('/albums');
  assert.equal(index.status, 200);
  assert.match(index.text, /Álbumes/);
  const detail = await agent.get('/albums/a1');
  assert.equal(detail.status, 200);
  assert.match(detail.text, /Marcos de referencia/);
});

test('album detail renders modal hooks to open and close photos in place', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const detail = await agent.get('/albums/a1');
  assert.equal(detail.status, 200);
  assert.match(detail.text, /data-photo-card="ph1"/);
  assert.match(detail.text, /data-photo-open="ph1"/);
  assert.match(detail.text, /id="photoViewer"/);
  assert.match(detail.text, /data-photo-modal-image/);
  assert.match(detail.text, /data-photo-modal-caption/);
  assert.match(detail.text, /data-bs-dismiss="modal"/);
});

test('photo favorite ajax returns incremental payload and preserves album route context', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const toggle = await agent.post('/ajax/photos/ph2/favorite');
  assert.equal(toggle.status, 200);
  assert.equal(toggle.type, 'application/json');
  assert.equal(toggle.body.ok, true);
  assert.equal(toggle.body.photo.id, 'ph2');
  assert.equal(toggle.body.photo.favoritedByViewer, true);
  assert.equal(toggle.headers.location, undefined);

  const detail = await agent.get('/albums/a1');
  assert.equal(detail.status, 200);
  assert.match(detail.text, /data-photo-card="ph2"/);
  assert.match(detail.text, /data-photo-favorite="ph2"/);
  assert.match(detail.text, /photo-favorite-btn active/);
});
