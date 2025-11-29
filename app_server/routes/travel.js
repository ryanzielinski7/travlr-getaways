const express = require('express');
const router = express.Router();
const controller = require('../controllers/travel');

router.get('/travel', controller.travelList);

module.exports = router;
