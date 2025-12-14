const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET single trip
const tripsReadOne = async (req, res) => {
  try {
    const trip = await Trip.findById(req.params.tripid);
    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json(err);
  }
};

// CREATE trip
const tripsCreate = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json(err);
  }
};

// UPDATE trip
const tripsUpdateOne = async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(
      req.params.tripid,
      req.body,
      { new: true }
    );
    res.status(200).json(trip);
  } catch (err) {
    res.status(400).json(err);
  }
};

// DELETE trip
const tripsDeleteOne = async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.tripid);
    res.status(204).send();
  } catch (err) {
    res.status(400).json(err);
  }
};

module.exports = {
  tripsList,
  tripsReadOne,
  tripsCreate,
  tripsUpdateOne,
  tripsDeleteOne
};
