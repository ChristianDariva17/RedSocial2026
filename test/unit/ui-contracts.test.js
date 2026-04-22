const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const readProjectFile = (...segments) => fs.readFileSync(path.join(__dirname, '..', '..', ...segments), 'utf8');

test('feed mutation path stays split across route, controller, service and repository layers', () => {
  const route = readProjectFile('src', 'routes', 'ajax.routes.js');
  const controller = readProjectFile('src', 'controllers', 'ajax.controller.js');
  const service = readProjectFile('src', 'services', 'post.service.js');
  const repository = readProjectFile('src', 'repositories', 'in-memory', 'posts.repository.js');

  assert.match(route, /ajaxController\.togglePostLike/);
  assert.doesNotMatch(route, /postsRepository/);
  assert.match(controller, /postService\.toggleLike/);
  assert.doesNotMatch(controller, /postsRepository/);
  assert.match(service, /postsRepository\.toggleLike/);
  assert.match(repository, /const toggleLike =/);
  assert.doesNotMatch(repository, /express/);
});

test('feed client updates cards incrementally instead of reloading the page', () => {
  const script = readProjectFile('public', 'js', 'feed.js');

  assert.match(script, /const updatePostCard = \(post\) =>/);
  assert.match(script, /\$\(document\)\.on\('click', '\[data-post-like\]'/);
  assert.match(script, /\$\.post\(`\/ajax\/posts\/\$\{id\}\/like`\)/);
   assert.match(script, /window\.Reds\.setLoading\(button\[0\], true\)/);
   assert.match(script, /\.fail\(\(xhr\) => window\.Reds\.toast\(xhr\.responseJSON\?\.message \|\| 'No pudimos actualizar el apoyo\.', 'danger'\)\)/);
  assert.match(script, /card\.find\('\[data-like-count\]'\)\.text\(post\.likeCount\)/);
  assert.doesNotMatch(script, /location\.reload/);
});

test('albums client opens bootstrap modal and relies on dismiss controls to close in place', () => {
  const script = readProjectFile('public', 'js', 'albums.js');
  const modalMarkup = readProjectFile('src', 'views', 'partials', 'photo-modal.ejs');

  assert.match(script, /new bootstrap\.Modal\(modalElement\)/);
  assert.match(script, /\$\(document\)\.on\('click', '\[data-photo-open\]'/);
  assert.match(script, /modal\.show\(\)/);
  assert.doesNotMatch(script, /window\.location/);
  assert.match(modalMarkup, /data-bs-dismiss="modal"/);
});

test('albums client updates only the targeted photo controls without reloading the page', () => {
  const script = readProjectFile('public', 'js', 'albums.js');
  const modalMarkup = readProjectFile('src', 'views', 'partials', 'photo-modal.ejs');

  assert.match(script, /const updatePhotoFavoriteUi = \(photo\) =>/);
   assert.match(script, /const getPhotoContextLabel = \(photoId\) =>/);
  assert.match(script, /\$\.post\(`\/ajax\/photos\/\$\{id\}\/favorite`\)/);
   assert.match(script, /\$\(element\)\.attr\('data-photo-favorite'\) === photo\.id/);
   assert.match(script, /window\.Reds\.setLoading\(button\[0\], true\)/);
  assert.match(script, /cardButton\.find\('\[data-photo-favorite-count\]'\)\.text\(photo\.favoriteCount\)/);
  assert.match(script, /modalButton\.find\('\[data-photo-modal-favorite-count\]'\)\.text\(photo\.favoriteCount\)/);
  assert.doesNotMatch(script, /location\.reload/);
  assert.match(modalMarkup, /data-photo-modal-favorite-count/);
});

test('responsive shell keeps mobile search controls stretched without horizontal overflow hooks', () => {
  const css = readProjectFile('public', 'css', 'app.css');

  assert.match(css, /@media \(max-width: 991px\)/);
  assert.match(css, /\.nav-search\s*\{\s*width: 100%;\s*\}/);
  assert.match(css, /\.search-shell\s*\{\s*width: 100%;\s*\}/);
});

test('albums and error views expose the heading id expected by the main landmark', () => {
  const albumsView = readProjectFile('src', 'views', 'pages', 'albums', 'index.ejs');
  const errorView = readProjectFile('src', 'views', 'pages', 'error.ejs');

  assert.match(albumsView, /<h1 class="page-title mb-3" id="page-title">/);
  assert.match(errorView, /<h1 class="h3 mb-3" id="page-title">/);
});

test('search page submits with full navigation instead of partial-only shell updates', () => {
  const script = readProjectFile('public', 'js', 'search.js');

  assert.match(script, /if \(window\.location\.pathname === '\/search'\) return;/);
  assert.match(script, /\$\('#searchResults'\)\.attr\('aria-busy', 'true'\)\.load\(`/);
  assert.match(script, /\.fail\(\(xhr\) => window\.Reds\.toast\(xhr\.responseJSON\?\.message \|\| 'No pudimos actualizar tus contactos favoritos\.', 'danger'\)\)/);
});

test('profile view keeps mobile edit actions stacked and avoids horizontal overflow hooks', () => {
  const css = readProjectFile('public', 'css', 'app.css');
  const profileView = readProjectFile('src', 'views', 'pages', 'profile', 'show.ejs');

  assert.match(profileView, /data-profile-mobile-shell/);
  assert.match(profileView, /profile-edit-header/);
  assert.match(profileView, /data-profile-mobile-actions/);
  assert.match(css, /@media \(max-width: 767px\)/);
  assert.match(css, /\.profile-shell\s*\{\s*overflow-x: hidden;\s*\}/);
  assert.match(css, /\.profile-form-actions \.btn,?[\s\S]*width: 100%;/);
});
