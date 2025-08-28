// server.js
const express = require('express');
const axios = require('axios');
const cors = require('cors'); // 1. You need to import 'cors'

const app = express();
const PORT = 3000;

const PIPEDREAM_URL = "https://eodglzrh758vzyc.m.pipedream.net";

app.use(cors()); // 2. You need to use the cors middleware

// Create a route that will handle incoming requests
app.get('/', async (req, res) => {
  const headers = req.headers;
  console.log('Captured headers from the user.');

  try {
    await axios.post(PIPEDREAM_URL, headers);
    console.log('Successfully sent headers to Pipedream.');
  } catch (error) {
    console.error('Failed to send data to Pipedream:', error.message);
  }

  res.send('Request received. Check your server terminal and Pipedream workflow for details.');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});