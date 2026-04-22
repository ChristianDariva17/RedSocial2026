const store = require('./store.repository');

const listAll = () => store.getState().posts;

const listSorted = () => [...listAll()].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

const findById = (id) => listAll().find((post) => post.id === id) || null;

const create = ({ authorId, content, imageUrl = '' }) => {
  const post = {
    id: store.nextId('p', 'post'),
    authorId,
    content,
    imageUrl,
    likeUserIds: [],
    favoriteUserIds: [],
    createdAt: new Date().toISOString()
  };
  listAll().push(post);
  return post;
};

const toggleListMember = (collection, userId) => {
  const index = collection.indexOf(userId);
  if (index === -1) {
    collection.push(userId);
    return true;
  }
  collection.splice(index, 1);
  return false;
};

const toggleLike = (postId, userId) => {
  const post = findById(postId);
  if (!post) return null;
  const liked = toggleListMember(post.likeUserIds, userId);
  return { liked, count: post.likeUserIds.length, post };
};

const toggleFavorite = (postId, userId) => {
  const post = findById(postId);
  if (!post) return null;
  const favorited = toggleListMember(post.favoriteUserIds, userId);
  return { favorited, count: post.favoriteUserIds.length, post };
};

module.exports = {
  listAll,
  listSorted,
  findById,
  create,
  toggleLike,
  toggleFavorite
};
