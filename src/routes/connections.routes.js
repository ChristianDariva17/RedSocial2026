const express = require('express');
const controller = require('../controllers/connections.controller');

const router = express.Router();

router.get('/', controller.index);
router.post('/:id', controller.add);

module.exports = router;
