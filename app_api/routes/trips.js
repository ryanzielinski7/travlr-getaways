const express = require('express');
const router = express.Router();
const passport = require('passport');
const ctrlTrips = require('../controllers/trips');

const jwtAuth = passport.authenticate('jwt', { session: false });

// Public (no auth)
router.get('/trips', ctrlTrips.tripsList);
router.get('/trips/:tripid', ctrlTrips.tripsReadOne);

// Protected (admin only)
router.post('/trips', jwtAuth, ctrlTrips.tripsCreate);
router.put('/trips/:tripid', jwtAuth, ctrlTrips.tripsUpdateOne);
router.delete('/trips/:tripid', jwtAuth, ctrlTrips.tripsDeleteOne);

module.exports = router;
