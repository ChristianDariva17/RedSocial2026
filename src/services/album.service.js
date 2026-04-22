const albumsRepository = require('../repositories/in-memory/albums.repository');
const usersRepository = require('../repositories/in-memory/users.repository');

const enrichPhoto = (photo, viewerId, album) => ({
  ...photo,
  albumTitle: album.title,
  favoritedByViewer: photo.favoriteUserIds.includes(viewerId),
  favoriteCount: photo.favoriteUserIds.length,
  owner: usersRepository.sanitizeUser(usersRepository.findById(album.ownerId))
});

const enrichAlbum = (album, viewerId) => ({
  ...album,
  owner: usersRepository.sanitizeUser(usersRepository.findById(album.ownerId)),
  photos: album.photos.map((photo) => enrichPhoto(photo, viewerId, album))
});

const listAlbums = (viewerId) => albumsRepository.listAll().map((album) => enrichAlbum(album, viewerId));

const getAlbum = (albumId, viewerId) => {
  const album = albumsRepository.findById(albumId);
  return album ? enrichAlbum(album, viewerId) : null;
};

const togglePhotoFavorite = (photoId, viewerId) => {
  const result = albumsRepository.togglePhotoFavorite(photoId, viewerId);
  if (!result) return null;
  return {
    ok: true,
    photo: enrichPhoto(result.photo, viewerId, result.album)
  };
};

module.exports = {
  listAlbums,
  getAlbum,
  togglePhotoFavorite
};
