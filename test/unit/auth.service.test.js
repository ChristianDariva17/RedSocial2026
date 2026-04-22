const test = require('node:test');
const assert = require('node:assert/strict');

const store = require('../../src/repositories/in-memory/store.repository');
const authService = require('../../src/services/auth.service');

test.beforeEach(() => store.reset());

test('register rejects duplicate username', () => {
  const result = authService.register({ username: 'alexcurator', email: 'otra@reds.dev', password: 'demo123' });
  assert.equal(result.ok, false);
  assert.match(result.error, /username/i);
});

test('register creates session user when input is unique', () => {
  const result = authService.register({ username: 'ana', email: 'ana@reds.dev', password: 'demo123', displayName: 'Ana' });
  assert.equal(result.ok, true);
  assert.equal(result.sessionUser.username, 'ana');
});
