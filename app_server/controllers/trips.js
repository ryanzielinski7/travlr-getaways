const mongoose = require('mongoose');
const Trips = mongoose.model('trips');

const tripsList = async (req, res) => {
  try {
    const trips = await Trips.find({});
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  tripsList
};
