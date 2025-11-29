const express = require('express');
const router = express.Router();
const controller = require('../controllers/travel');
const tripsController = require('../controllers/trips');

router.get('/travel', controller.travelList);
router.get('/api/trips', tripsController.tripsList);

module.exports = router;
