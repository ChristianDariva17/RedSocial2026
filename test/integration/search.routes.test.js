const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('search ajax returns only user/contact results partials', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });
  const found = await agent.get('/ajax/search?q=david');
  assert.equal(found.status, 200);
  assert.match(found.text, /David/);
  const empty = await agent.get('/ajax/search?q=fundamentos%20claros');
  assert.equal(empty.status, 200);
  assert.doesNotMatch(empty.text, /Curator is where editorial systems/);
  assert.match(empty.text, /Sin coincidencias/);
  assert.match(empty.text, /No encontramos usuarios o contactos para esa búsqueda/);
});

test('authenticated pages reuse the shared search shell and navigation entry points', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const pages = ['/feed', '/search', '/albums'];

  for (const path of pages) {
    const response = await agent.get(path);
    assert.equal(response.status, 200);
    assert.match(response.text, /href="\/favorites"/);
    assert.match(response.text, /href="\/connections"/);
    assert.match(response.text, /href="\/search"/);
    assert.match(response.text, /data-search-form/);
    assert.match(response.text, /data-search-input/);
  }
});
