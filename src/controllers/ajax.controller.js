const postService = require('../services/post.service');
const albumService = require('../services/album.service');
const userService = require('../services/user.service');

const respondNotFound = (res) => res.status(404).json({ ok: false, message: 'No encontrado.' });

const createPost = (req, res) => {
  const result = postService.createPost(req.session.user.id, req.body);
  if (!result.ok) {
    return res.status(422).json({ ok: false, message: result.error });
  }
  return res.status(201).json({ ok: true, post: result.post, message: 'Publicación creada.' });
};

const togglePostLike = (req, res) => {
  const result = postService.toggleLike(req.params.id, req.session.user.id);
  if (!result) return respondNotFound(res);
  return res.json({ ok: true, post: result.post, message: 'Me gusta actualizado.' });
};

const togglePostFavorite = (req, res) => {
  const result = postService.toggleFavorite(req.params.id, req.session.user.id);
  if (!result) return respondNotFound(res);
  return res.json({ ok: true, post: result.post, message: 'Favorito actualizado.' });
};

const togglePhotoFavorite = (req, res) => {
  const result = albumService.togglePhotoFavorite(req.params.id, req.session.user.id);
  if (!result) return respondNotFound(res);
  return res.json({ ok: true, photo: result.photo, message: 'Favorito de foto actualizado.' });
};

const toggleContactFavorite = (req, res) => {
  const result = userService.toggleFavoriteContact(req.session.user.id, req.params.id);
  if (!result) return respondNotFound(res);
  return res.json({ ok: true, contact: result.contact, isFavorite: result.isFavorite, message: 'Favorito de contacto actualizado.' });
};

module.exports = {
  createPost,
  togglePostLike,
  togglePostFavorite,
  togglePhotoFavorite,
  toggleContactFavorite
};
