const test = require('node:test');
const assert = require('node:assert/strict');

const store = require('../../src/repositories/in-memory/store.repository');
const albumService = require('../../src/services/album.service');

test.beforeEach(() => store.reset());

test('togglePhotoFavorite updates photo without reload semantics', () => {
  const result = albumService.togglePhotoFavorite('ph2', 'u1');
  assert.equal(result.ok, true);
  assert.equal(result.photo.favoritedByViewer, true);
});
