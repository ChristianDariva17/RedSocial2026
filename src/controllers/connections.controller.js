const userService = require('../services/user.service');
const { renderPage } = require('../utils/render.util');

const index = (req, res) => {
  const { connections, suggestions } = userService.listConnections(req.session.user.id);
  renderPage(res, 'pages/connections/index', {
    title: 'Contactos',
    connections,
    suggestions
  });
};

const add = (req, res) => {
  const result = userService.addContact(req.session.user.id, req.params.id);
  req.session.flash = {
    type: result.ok ? 'success' : 'warning',
    message: result.ok ? 'Contacto agregado.' : result.error
  };
  res.redirect('/connections');
};

module.exports = {
  index,
  add
};
