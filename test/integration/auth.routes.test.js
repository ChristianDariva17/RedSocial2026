const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('guest is redirected from protected pages', async () => {
  const response = await request(app).get('/feed');
  assert.equal(response.status, 302);
  assert.equal(response.headers.location, '/login');
});

test('register logs user in and redirects to feed', async () => {
  const response = await request(app).post('/register').type('form').send({ username: 'ana', email: 'ana@reds.dev', password: 'demo123', displayName: 'Ana' });
  assert.equal(response.status, 302);
  assert.equal(response.headers.location, '/feed');
});

test('duplicate registration by email keeps guest unauthenticated', async () => {
  const agent = request.agent(app);
  const response = await agent.post('/register').type('form').send({
    username: 'ana',
    email: 'alex@reds.dev',
    password: 'demo123',
    displayName: 'Ana'
  });

  assert.equal(response.status, 302);
  assert.equal(response.headers.location, '/login');

  const protectedPage = await agent.get('/feed');
  assert.equal(protectedPage.status, 302);
  assert.equal(protectedPage.headers.location, '/login');
});

test('duplicate registration by username shows validation feedback and keeps guest unauthenticated', async () => {
  const agent = request.agent(app);
  const response = await agent.post('/register').type('form').send({
    username: 'alexcurator',
    email: 'otra@reds.dev',
    password: 'demo123',
    displayName: 'Otro Alex'
  });

  assert.equal(response.status, 302);
  assert.equal(response.headers.location, '/login');

  const loginPage = await agent.get('/login');
  assert.equal(loginPage.status, 200);
  assert.match(loginPage.text, /Ese username ya existe/);

  const protectedPage = await agent.get('/feed');
  assert.equal(protectedPage.status, 302);
  assert.equal(protectedPage.headers.location, '/login');
});

test('registered auth state is lost after in-memory restart', async () => {
  const agent = request.agent(app);

  const registered = await agent.post('/register').type('form').send({
    username: 'ana',
    email: 'ana@reds.dev',
    password: 'demo123',
    displayName: 'Ana'
  });

  assert.equal(registered.status, 302);
  assert.equal(registered.headers.location, '/feed');
  assert.equal((await agent.get('/feed')).status, 200);

  store.reset();

  const staleSession = await agent.get('/feed');
  assert.equal(staleSession.status, 302);
  assert.equal(staleSession.headers.location, '/login');

  const restartLogin = await request(app).post('/login').type('form').send({ username: 'ana', password: 'demo123' });
  assert.equal(restartLogin.status, 302);
  assert.equal(restartLogin.headers.location, '/login');
});
