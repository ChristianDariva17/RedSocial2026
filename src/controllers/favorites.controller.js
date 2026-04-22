const userService = require('../services/user.service');
const postService = require('../services/post.service');
const { renderPage } = require('../utils/render.util');

const index = (req, res) => {
  renderPage(res, 'pages/favorites/index', {
    title: 'Guardados',
    favorites: userService.getFavorites(req.session.user.id),
    feed: postService.getFeed(req.session.user.id)
  });
};

module.exports = {
  index
};
