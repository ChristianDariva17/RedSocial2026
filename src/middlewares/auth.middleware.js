const usersRepository = require('../repositories/in-memory/users.repository');

const clearStaleSession = (req) => {
  delete req.session.user;
};

const requireAuth = (req, res, next) => {
  if (!req.session.user || !usersRepository.findById(req.session.user.id)) {
    clearStaleSession(req);
    req.session.flash = { type: 'warning', message: 'Primero iniciá sesión.' };
    return res.redirect('/login');
  }
  return next();
};

const requireGuest = (req, res, next) => {
  if (req.session.user && !usersRepository.findById(req.session.user.id)) {
    clearStaleSession(req);
  }
  if (req.session.user) {
    return res.redirect('/feed');
  }
  return next();
};

module.exports = {
  requireAuth,
  requireGuest
};
