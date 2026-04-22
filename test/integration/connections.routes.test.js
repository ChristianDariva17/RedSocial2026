const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('connections page and favorites page render grouped content', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });
  const connections = await agent.get('/connections');
  assert.equal(connections.status, 200);
  assert.match(connections.text, /Tus contactos/);
  const favorites = await agent.get('/favorites');
  assert.equal(favorites.status, 200);
  assert.match(favorites.text, /guardados/);
});

test('add contact stores relationship and shows it immediately', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'david', password: 'demo123' });

  const before = await agent.get('/connections');
  assert.equal(before.status, 200);
  assert.match(before.text, /Sarah/);
  assert.doesNotMatch(before.text, /Ese contacto ya existe/);

  const add = await agent.post('/connections/u3');
  assert.equal(add.status, 302);
  assert.equal(add.headers.location, '/connections');

  const after = await agent.get('/connections');
  assert.equal(after.status, 200);
  assert.match(after.text, /Contacto agregado/);
  assert.match(after.text, /Sarah/);

  const david = store.getState().users.find((user) => user.username === 'david');
  assert.ok(david.connectionIds.includes('u3'));
});

test('repeating add contact keeps a single relationship and shows visible duplicate feedback', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'david', password: 'demo123' });

  const firstAdd = await agent.post('/connections/u3');
  assert.equal(firstAdd.status, 302);
  assert.equal(firstAdd.headers.location, '/connections');

  const secondAdd = await agent.post('/connections/u3');
  assert.equal(secondAdd.status, 302);
  assert.equal(secondAdd.headers.location, '/connections');

  const page = await agent.get('/connections');
  assert.equal(page.status, 200);
  assert.match(page.text, /Ese contacto ya existe/);
  assert.match(page.text, /Contacto activo/);

  const david = store.getState().users.find((user) => user.username === 'david');
  assert.equal(david.connectionIds.filter((id) => id === 'u3').length, 1);
});

test('toggling contact favorite updates contact group without losing post and photo favorites', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const toggle = await agent.post('/ajax/contacts/u3/favorite');
  assert.equal(toggle.status, 200);
  assert.equal(toggle.type, 'application/json');
  assert.equal(toggle.body.ok, true);
  assert.equal(toggle.body.contact.username, 'sarah');
  assert.equal(toggle.body.isFavorite, true);

  const favorites = await agent.get('/favorites');
  assert.equal(favorites.status, 200);
  assert.match(favorites.text, /Publicaciones guardadas/);
  assert.match(favorites.text, /Fotos favoritas/);
  assert.match(favorites.text, /Contactos favoritos/);
  assert.match(favorites.text, /Sarah/);
  assert.match(favorites.text, /Curator es el punto donde se encuentran/);
  assert.match(favorites.text, /Marcos de referencia/);
  assert.match(favorites.text, /Mesa de edición/);

  const state = store.getState();
  assert.ok(state.posts.find((post) => post.id === 'p1').favoriteUserIds.includes('u1'));
  assert.ok(state.albums.flatMap((album) => album.photos).find((photo) => photo.id === 'ph1').favoriteUserIds.includes('u1'));
  assert.ok(state.albums.flatMap((album) => album.photos).find((photo) => photo.id === 'ph3').favoriteUserIds.includes('u1'));
});
