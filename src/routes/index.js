const express = require('express');

const authRoutes = require('./auth.routes');
const feedRoutes = require('./feed.routes');
const profileRoutes = require('./profile.routes');
const connectionsRoutes = require('./connections.routes');
const favoritesRoutes = require('./favorites.routes');
const albumsRoutes = require('./albums.routes');
const searchRoutes = require('./search.routes');
const ajaxRoutes = require('./ajax.routes');
const { requireAuth } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', (req, res) => res.redirect(req.session.user ? '/feed' : '/login'));
router.use(authRoutes);
router.use('/feed', requireAuth, feedRoutes);
router.use('/profile', requireAuth, profileRoutes);
router.use('/connections', requireAuth, connectionsRoutes);
router.use('/favorites', requireAuth, favoritesRoutes);
router.use('/albums', requireAuth, albumsRoutes);
router.use('/search', requireAuth, searchRoutes);
router.use('/ajax', requireAuth, ajaxRoutes);

module.exports = router;
