const postsRepository = require('../repositories/in-memory/posts.repository');
const usersRepository = require('../repositories/in-memory/users.repository');

const formatPost = (post, viewerId) => {
  const author = usersRepository.sanitizeUser(usersRepository.findById(post.authorId));
  return {
    ...post,
    author,
    likeCount: post.likeUserIds.length,
    favoriteCount: post.favoriteUserIds.length,
    likedByViewer: post.likeUserIds.includes(viewerId),
    favoritedByViewer: post.favoriteUserIds.includes(viewerId)
  };
};

const getFeed = (viewerId) => postsRepository.listSorted().map((post) => formatPost(post, viewerId));

const createPost = (viewerId, input) => {
  const content = String(input.content || '').trim();
  if (!content) {
    return { ok: false, error: 'Escribí algo antes de publicar.' };
  }
  const imageUrl = String(input.imageUrl || '').trim();
  const post = postsRepository.create({ authorId: viewerId, content, imageUrl });
  return { ok: true, post: formatPost(post, viewerId) };
};

const toggleLike = (postId, viewerId) => {
  const result = postsRepository.toggleLike(postId, viewerId);
  if (!result) return null;
  return { ok: true, post: formatPost(result.post, viewerId) };
};

const toggleFavorite = (postId, viewerId) => {
  const result = postsRepository.toggleFavorite(postId, viewerId);
  if (!result) return null;
  return { ok: true, post: formatPost(result.post, viewerId) };
};

module.exports = {
  getFeed,
  createPost,
  toggleLike,
  toggleFavorite,
  formatPost
};
