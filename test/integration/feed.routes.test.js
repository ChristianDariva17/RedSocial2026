const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('feed renders for authenticated user and ajax create validates content', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });
  const page = await agent.get('/feed');
  assert.equal(page.status, 200);
  assert.match(page.text, /Curator/);
  assert.match(page.text, /¿Qué querés compartir hoy, Alex\?/);
  const invalid = await agent.post('/ajax/posts').send({ content: '   ' });
  assert.equal(invalid.status, 422);
});

test('ajax publish stores a new post and shows it first in feed and profile activity', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const create = await agent.post('/ajax/posts').send({ content: 'Nueva publicación de prueba', imageUrl: '' });
  assert.equal(create.status, 201);
  assert.equal(create.body.ok, true);
  assert.equal(create.body.post.content, 'Nueva publicación de prueba');

  const feed = await agent.get('/feed');
  assert.equal(feed.status, 200);
  assert.match(feed.text, /Nueva publicación de prueba/);
  assert.ok(feed.text.indexOf('Nueva publicación de prueba') < feed.text.indexOf('Curator es el punto donde se encuentran'));

  const profile = await agent.get('/profile/alexcurator');
  assert.equal(profile.status, 200);
  assert.match(profile.text, /Actividad reciente/);
  assert.match(profile.text, /Nueva publicación de prueba/);
});

test('ajax like toggles a single post payload without full-page redirect', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const response = await agent.post('/ajax/posts/p2/like');
  assert.equal(response.status, 200);
  assert.equal(response.type, 'application/json');
  assert.equal(response.body.ok, true);
  assert.equal(response.body.post.id, 'p2');
  assert.equal(response.body.post.likedByViewer, false);
  assert.equal(response.body.post.likeCount, 1);
  assert.ok(!('location' in response.headers));

  const feed = await agent.get('/feed');
  assert.equal(feed.status, 200);
  assert.match(feed.text, /data-post-card="p2"/);
});
