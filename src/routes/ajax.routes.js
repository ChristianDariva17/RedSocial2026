const express = require('express');
const ajaxController = require('../controllers/ajax.controller');
const feedController = require('../controllers/feed.controller');
const searchController = require('../controllers/search.controller');

const router = express.Router();

router.post('/posts', ajaxController.createPost);
router.post('/posts/:id/like', ajaxController.togglePostLike);
router.post('/posts/:id/favorite', ajaxController.togglePostFavorite);
router.post('/photos/:id/favorite', ajaxController.togglePhotoFavorite);
router.post('/contacts/:id/favorite', ajaxController.toggleContactFavorite);
router.get('/feed', feedController.feedPartial);
router.get('/search', searchController.searchAjax);

module.exports = router;
