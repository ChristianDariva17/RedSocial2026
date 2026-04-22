const usersRepository = require('../repositories/in-memory/users.repository');
const postsRepository = require('../repositories/in-memory/posts.repository');
const albumsRepository = require('../repositories/in-memory/albums.repository');

const enrichUser = (user, viewerId) => {
  if (!user) return null;
  const safeUser = usersRepository.sanitizeUser(user);
  return {
    ...safeUser,
    isOwnProfile: user.id === viewerId,
    isContact: Boolean(viewerId && usersRepository.findById(viewerId)?.connectionIds.includes(user.id)),
    isFavoriteContact: Boolean(viewerId && usersRepository.findById(viewerId)?.favoriteContactIds.includes(user.id))
  };
};

const getProfileByUsername = (username, viewerId) => {
  const user = usersRepository.findByUsername(username);
  if (!user) return null;
  const posts = postsRepository.listSorted().filter((post) => post.authorId === user.id).slice(0, 5);
  const albums = albumsRepository.listByOwnerId(user.id);
  return {
    profile: enrichUser(user, viewerId),
    stats: {
      posts: postsRepository.listAll().filter((post) => post.authorId === user.id).length,
      contacts: user.connectionIds.length,
      albums: albums.length
    },
    recentPosts: posts.map((post) => ({ ...post })),
    albums
  };
};

const updateProfile = (userId, input) => {
  const displayName = String(input.displayName || '').trim();
  if (!displayName) {
    return { ok: false, error: 'El nombre visible es obligatorio.' };
  }
  const user = usersRepository.updateProfile(userId, {
    displayName,
    bio: String(input.bio || '').trim(),
    location: String(input.location || '').trim(),
    avatarUrl: String(input.avatarUrl || '').trim() || `https://i.pravatar.cc/160?u=${userId}`
  });
  return { ok: true, user: enrichUser(user, userId) };
};

const addContact = (userId, targetId) => {
  const result = usersRepository.addConnection(userId, targetId);
  if (!result.ok && result.reason === 'duplicate') {
    return { ok: false, error: 'Ese contacto ya existe.' };
  }
  if (!result.ok) {
    return { ok: false, error: 'No pudimos agregar el contacto.' };
  }
  return { ok: true };
};

const toggleFavoriteContact = (userId, targetId) => {
  const target = usersRepository.findById(targetId);
  if (!target) return null;
  const result = usersRepository.toggleFavoriteContact(userId, targetId);
  return {
    ...result,
    contact: enrichUser(target, userId)
  };
};

const listConnections = (userId) => {
  const viewer = usersRepository.findById(userId);
  const connections = viewer.connectionIds
    .map((id) => usersRepository.findById(id))
    .filter(Boolean)
    .map((user) => enrichUser(user, userId));
  const suggestions = usersRepository.listAll()
    .filter((user) => user.id !== userId && !viewer.connectionIds.includes(user.id))
    .map((user) => enrichUser(user, userId));
  return { connections, suggestions };
};

const getFavorites = (userId) => {
  const user = usersRepository.findById(userId);
  const favoriteContacts = user.favoriteContactIds
    .map((id) => usersRepository.findById(id))
    .filter(Boolean)
    .map((item) => enrichUser(item, userId));

  const favoritePosts = postsRepository
    .listSorted()
    .filter((post) => post.favoriteUserIds.includes(userId));

  const favoritePhotos = albumsRepository
    .listAll()
    .flatMap((album) => album.photos.map((photo) => ({ ...photo, album })))
    .filter((photo) => photo.favoriteUserIds.includes(userId));

  return {
    contacts: favoriteContacts,
    posts: favoritePosts,
    photos: favoritePhotos
  };
};

const listSearchableUsers = (userId, query) => {
  const normalized = String(query || '').trim().toLowerCase();
  if (!normalized) return [];
  return usersRepository
    .listAll()
    .filter((user) => [user.username, user.displayName, user.email, user.location].join(' ').toLowerCase().includes(normalized))
    .map((user) => enrichUser(user, userId));
};

module.exports = {
  enrichUser,
  getProfileByUsername,
  updateProfile,
  addContact,
  toggleFavoriteContact,
  listConnections,
  getFavorites,
  listSearchableUsers
};
