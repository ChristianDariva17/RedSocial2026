const authService = require('../services/auth.service');
const { renderPage } = require('../utils/render.util');

const showLogin = (req, res) => {
  renderPage(res, 'pages/auth/login', {
    title: 'Ingresar a REDS',
    formMode: 'login',
    seedCredentials: { username: 'alexcurator', password: 'demo123' }
  });
};

const login = (req, res) => {
  const result = authService.login(req.body);
  if (!result.ok) {
    req.session.flash = { type: 'danger', message: result.error };
    return res.redirect('/login');
  }
  req.session.user = result.sessionUser;
  req.session.flash = { type: 'success', message: `Bienvenida, ${result.user.displayName}.` };
  return res.redirect('/feed');
};

const register = (req, res) => {
  const result = authService.register(req.body);
  if (!result.ok) {
    req.session.flash = { type: 'danger', message: result.error };
    return res.redirect('/login');
  }
  req.session.user = result.sessionUser;
  req.session.flash = { type: 'success', message: 'Cuenta demo creada. Ya estás adentro.' };
  return res.redirect('/feed');
};

const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

module.exports = {
  showLogin,
  login,
  register,
  logout
};
