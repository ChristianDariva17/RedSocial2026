const test = require('node:test');
const assert = require('node:assert/strict');

const store = require('../../src/repositories/in-memory/store.repository');
const userService = require('../../src/services/user.service');
const postService = require('../../src/services/post.service');
const albumService = require('../../src/services/album.service');

test.beforeEach(() => store.reset());

test('favorites are grouped by posts photos and contacts', () => {
  postService.toggleFavorite('p2', 'u1');
  albumService.togglePhotoFavorite('ph2', 'u1');
  userService.toggleFavoriteContact('u1', 'u3');
  const favorites = userService.getFavorites('u1');
  assert.ok(favorites.posts.length >= 1);
  assert.ok(favorites.photos.length >= 1);
  assert.ok(favorites.contacts.length >= 1);
});

test('addContact prevents duplicates', () => {
  const result = userService.addContact('u1', 'u2');
  assert.equal(result.ok, false);
});
