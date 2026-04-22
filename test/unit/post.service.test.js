const test = require('node:test');
const assert = require('node:assert/strict');

const store = require('../../src/repositories/in-memory/store.repository');
const postService = require('../../src/services/post.service');

test.beforeEach(() => store.reset());

test('createPost rejects blank content', () => {
  const result = postService.createPost('u1', { content: '   ' });
  assert.equal(result.ok, false);
});

test('toggleFavorite updates only target post', () => {
  const result = postService.toggleFavorite('p2', 'u1');
  assert.equal(result.ok, true);
  assert.equal(result.post.favoritedByViewer, true);
});
