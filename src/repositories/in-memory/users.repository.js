const store = require('./store.repository');

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password, ...safeUser } = user;
  return safeUser;
};

const listAll = () => store.getState().users;

const findById = (id) => listAll().find((user) => user.id === id) || null;
const findByUsername = (username) => listAll().find((user) => user.username === username) || null;
const findByEmail = (email) => listAll().find((user) => user.email === email) || null;

const create = ({ username, email, password, displayName }) => {
  const user = {
    id: store.nextId('u', 'user'),
    username,
    email,
    password,
    displayName,
    avatarUrl: `https://i.pravatar.cc/160?u=${username}`,
    bio: 'Nuevo en REDS. Ajustá tu perfil para contar quién sos.',
    location: 'Remoto',
    connectionIds: [],
    favoriteContactIds: [],
    albumIds: []
  };
  listAll().push(user);
  return user;
};

const updateProfile = (userId, input) => {
  const user = findById(userId);
  if (!user) return null;
  user.displayName = input.displayName;
  user.bio = input.bio;
  user.location = input.location;
  user.avatarUrl = input.avatarUrl;
  return user;
};

const addConnection = (userId, targetId) => {
  const user = findById(userId);
  const target = findById(targetId);
  if (!user || !target) return { ok: false, reason: 'not-found' };
  if (user.connectionIds.includes(targetId)) {
    return { ok: false, reason: 'duplicate', user };
  }
  user.connectionIds.push(targetId);
  return { ok: true, user };
};

const toggleFavoriteContact = (userId, targetId) => {
  const user = findById(userId);
  if (!user) return null;
  const index = user.favoriteContactIds.indexOf(targetId);
  const isFavorite = index === -1;
  if (isFavorite) {
    user.favoriteContactIds.push(targetId);
  } else {
    user.favoriteContactIds.splice(index, 1);
  }
  return { isFavorite, favorites: [...user.favoriteContactIds] };
};

module.exports = {
  sanitizeUser,
  listAll,
  findById,
  findByUsername,
  findByEmail,
  create,
  updateProfile,
  addConnection,
  toggleFavoriteContact
};
