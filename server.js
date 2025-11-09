const express = require('express');
const path = require('path');
const hbs = require('hbs');

const app = express();

// Set up Handlebars view engine
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Bring in routes
const travelRouter = require('./app_server/routes/travel');
app.use('/', travelRouter);

// Start the server
const port = 3000;
app.listen(port, () => {
  console.log(`Travlr Getaways running at http://localhost:${port}`);
});