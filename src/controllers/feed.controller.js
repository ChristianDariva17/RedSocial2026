const postService = require('../services/post.service');
const userService = require('../services/user.service');
const { renderPage, renderTemplateToString } = require('../utils/render.util');

const buildStories = (feed, connections, currentUser) => {
  const map = new Map();

  [currentUser, ...connections, ...feed.map((post) => post.author)].filter(Boolean).forEach((user, index) => {
    if (!map.has(user.id)) {
      map.set(user.id, {
        ...user,
        accent: index % 2 === 0 ? 'blue' : 'sand'
      });
    }
  });

  return [...map.values()].slice(0, 7);
};

const buildTrends = (feed) => feed.slice(0, 3).map((post, index) => ({
  id: `trend-${post.id}`,
  rank: `0${index + 1}`,
  label: post.author.tagline || post.author.location || 'Curator',
  title: post.trendTitle || post.content.slice(0, 64),
  meta: post.trendMeta || `${post.likeCount} lectoras · ${post.author.displayName}`
}));

const buildSpotlight = (feed) => feed
  .filter((post) => post.imageUrl)
  .slice(0, 2)
  .map((post) => ({
    id: `spotlight-${post.id}`,
    title: post.author.displayName,
    subtitle: post.author.location || 'REDS',
    imageUrl: post.imageUrl,
    href: `/profile/${post.author.username}`
  }));

const index = (req, res) => {
  const viewerId = req.session.user.id;
  const feed = postService.getFeed(viewerId);
  const { connections, suggestions } = userService.listConnections(viewerId);

  renderPage(res, 'pages/feed/index', {
    title: 'Feed',
    feed,
    stories: buildStories(feed, connections, res.locals.currentUser),
    trends: buildTrends(feed),
    suggestions: suggestions.slice(0, 3),
    spotlight: buildSpotlight(feed)
  });
};

const create = (req, res) => {
  const result = postService.createPost(req.session.user.id, req.body);
  if (!result.ok) {
    req.session.flash = { type: 'danger', message: result.error };
    return res.redirect('/feed');
  }
  req.session.flash = { type: 'success', message: 'Publicación creada.' };
  return res.redirect('/feed');
};

const feedPartial = async (req, res, next) => {
  try {
    const html = await renderTemplateToString('partials/feed-list', {
      feed: postService.getFeed(req.session.user.id),
      currentUser: res.locals.currentUser
    });
    res.send(html);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  index,
  create,
  feedPartial
};
