const searchService = require('../services/search.service');
const { renderPage, renderTemplateToString } = require('../utils/render.util');

const index = (req, res) => {
  const query = String(req.query.q || '');
  renderPage(res, 'pages/search/index', {
    title: 'Buscar',
    query,
    results: query ? searchService.searchUsersAndContacts(req.session.user.id, query) : []
  });
};

const searchAjax = async (req, res, next) => {
  try {
    const query = String(req.query.q || '');
    const html = await renderTemplateToString('partials/search-results', {
      query,
      results: searchService.searchUsersAndContacts(req.session.user.id, query),
      currentUser: res.locals.currentUser
    });
    res.send(html);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  index,
  searchAjax
};
