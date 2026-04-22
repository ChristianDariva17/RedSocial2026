const test = require('node:test');
const assert = require('node:assert/strict');

const store = require('../../src/repositories/in-memory/store.repository');
const searchService = require('../../src/services/search.service');

test.beforeEach(() => store.reset());

test('search only returns users and contacts scope', () => {
  const userResults = searchService.searchUsersAndContacts('u1', 'david');
  const postOnlyResults = searchService.searchUsersAndContacts('u1', 'fundamentos claros');
  assert.equal(userResults[0].username, 'david');
  assert.equal(postOnlyResults.length, 0);
});
