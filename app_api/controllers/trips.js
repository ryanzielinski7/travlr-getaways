const mongoose = require('mongoose');
const Trips = mongoose.model('trips');

// GET all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trips.find({});
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET one trip by code
const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trips.findOne({ code: req.params.tripCode });

    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode
};
