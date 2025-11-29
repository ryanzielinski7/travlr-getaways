const axios = require('axios');

const travelList = async (req, res) => {
  try {
    const response = await axios.get('http://localhost:3000/api/trips');
    const trips = response.data;

    res.render('travel', {
      title: 'Travlr Getaways',
      trips
    });
  } catch (err) {
    console.log(err);
    res.render('error', { message: 'Unable to load trips from API' });
  }
};

module.exports = { travelList };
