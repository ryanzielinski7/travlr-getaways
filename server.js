require('dotenv').config();

const express = require('express');
const path = require('path');
const hbs = require('hbs');
const passport = require('passport');

// Load mongodb and models
require('./app_api/models/db');
require('./app_api/config/passport');

const app = express();

// Enable JSON parsing
app.use(express.json());

// Initialize passport
app.use(passport.initialize());

// Set up Handlebars
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// WEBSITE ROUTES
const travelRouter = require('./app_server/routes/travel');
app.use('/', travelRouter);

// API ROUTES
const tripsRouter = require('./app_api/routes/trips');
const authRouter = require('./app_api/routes/auth');

app.use('/api', tripsRouter);
app.use('/api', authRouter);

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Travlr Getaways running at http://localhost:${port}`);
});
