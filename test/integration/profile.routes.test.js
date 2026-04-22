const test = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');

const app = require('../../src/app');
const store = require('../../src/repositories/in-memory/store.repository');

test.beforeEach(() => store.reset());

test('profile page shows editable own profile and ajax update works', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });
  const page = await agent.get('/profile/alexcurator');
  assert.equal(page.status, 200);
  assert.match(page.text, /Editar perfil/);
  assert.match(page.text, /data-profile-mobile-shell/);
  assert.match(page.text, /profile-edit-header/);
  assert.match(page.text, /data-profile-mobile-actions/);
  const update = await agent.post('/profile/alexcurator').send({ displayName: 'Alex Curator Updated', bio: 'Bio', location: 'BA', avatarUrl: 'https://i.pravatar.cc/160?img=12' });
  assert.equal(update.status, 200);
  assert.equal(update.body.ok, true);
});

test('foreign profile is read-only and keeps responsive shell classes', async () => {
  const agent = request.agent(app);
  await agent.post('/login').type('form').send({ username: 'alexcurator', password: 'demo123' });

  const page = await agent.get('/profile/david');
  assert.equal(page.status, 200);
  assert.doesNotMatch(page.text, /Editar perfil/);
  assert.match(page.text, /class="page-main-grid page-main-grid--sidebar"/);
  assert.match(page.text, /class="page-column-stack page-column-sticky"/);
  assert.match(page.text, /class="page-column-stack"/);

  const forbidden = await agent.post('/profile/david').send({ displayName: 'Hack' });
  assert.equal(forbidden.status, 403);
  assert.equal(forbidden.body.ok, false);
});
