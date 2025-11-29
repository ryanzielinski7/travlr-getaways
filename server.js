const express = require('express');
const path = require('path');
const hbs = require('hbs');

// Load mongodb
require('./app_api/models/db');   // now loading db from app_api

const app = express();

// Enable JSON parsing
app.use(express.json());

// Set up Handlebars
app.set('views', path.join(__dirname, 'app_server', 'views'));
app.set('view engine', 'hbs');

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// WEBSITE ROUTES
const travelRouter = require('./app_server/routes/travel');
app.use('/', travelRouter);

// API ROUTES (MODULE 5)
const apiRouter = require("./app_api/routes/trips");
app.use("/api", apiRouter);

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Travlr Getaways running at http://localhost:${port}`);
});

