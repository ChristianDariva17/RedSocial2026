const store = require('./store.repository');

const listAll = () => store.getState().albums;

const findById = (id) => listAll().find((album) => album.id === id) || null;

const listByOwnerId = (ownerId) => listAll().filter((album) => album.ownerId === ownerId);

const findPhotoById = (photoId) => {
  for (const album of listAll()) {
    const photo = album.photos.find((item) => item.id === photoId);
    if (photo) {
      return { album, photo };
    }
  }
  return null;
};

const togglePhotoFavorite = (photoId, userId) => {
  const found = findPhotoById(photoId);
  if (!found) return null;
  const index = found.photo.favoriteUserIds.indexOf(userId);
  const favorited = index === -1;
  if (favorited) {
    found.photo.favoriteUserIds.push(userId);
  } else {
    found.photo.favoriteUserIds.splice(index, 1);
  }
  return {
    favorited,
    count: found.photo.favoriteUserIds.length,
    album: found.album,
    photo: found.photo
  };
};

module.exports = {
  listAll,
  findById,
  listByOwnerId,
  findPhotoById,
  togglePhotoFavorite
};
