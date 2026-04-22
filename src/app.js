const path = require('path');
const express = require('express');
const session = require('express-session');

const sessionConfig = require('./config/session');
const routes = require('./routes');
const usersRepository = require('./repositories/in-memory/users.repository');
const userService = require('./services/user.service');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use('/public', express.static(path.join(__dirname, '..', 'public')));
app.use(session(sessionConfig));

app.use((req, res, next) => {
  const sessionUser = req.session.user ? usersRepository.findById(req.session.user.id) : null;
  res.locals.currentUser = sessionUser ? userService.enrichUser(sessionUser, req.session.user.id) : null;
  res.locals.currentPath = req.path;
  res.locals.flash = req.session.flash || null;
  delete req.session.flash;
  next();
});

app.use(routes);

app.use((req, res) => {
  res.status(404).render('pages/error', {
    title: 'No encontrado',
    message: 'La ruta que buscás no existe.'
  });
});

app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).render('pages/error', {
    title: 'Error interno',
    message: 'Algo salió mal. Probá de nuevo.'
  });
});

module.exports = app;
