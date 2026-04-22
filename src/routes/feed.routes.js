const express = require('express');
const controller = require('../controllers/feed.controller');

const router = express.Router();

router.get('/', controller.index);
router.post('/', controller.create);

module.exports = router;
