const fs = require('fs');
const path = require('path');

const travelList = (req, res) => {
  // Read trips.json dynamically
  const tripsFilePath = path.join(__dirname, '../../trips.json');
  const tripsData = JSON.parse(fs.readFileSync(tripsFilePath, 'utf8'));

  res.render('travel', { 
    title: 'Travlr Getaways',
    trips: tripsData
  });
};

module.exports = { travelList };

