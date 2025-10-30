const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();

// Enable CORS so your phone can access the server
app.use(cors());

// Parse JSON requests (not strictly needed here but good practice)
app.use(express.json());

// Load recommendations from recs.json
const recsPath = path.join(__dirname, 'recs.json');
let recommendations = {};
try {
  recommendations = JSON.parse(fs.readFileSync(recsPath, 'utf-8'));
} catch (err) {
  console.error("Error reading recs.json:", err);
  process.exit(1); // exit if JSON is invalid
}

// API endpoint to get recommendations for a condition
app.get('/recommendations/:condition', (req, res) => {
  const condition = req.params.condition.toLowerCase();

  if (recommendations[condition]) {
    res.json(recommendations[condition]);
  } else {
    res.status(404).json({ error: 'Condition not found' });
  }
});

// Start server on all network interfaces so it’s reachable by phone
const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on all interfaces, port ${PORT}`);
  console.log(`Access from other devices: http://192.168.0.103:${PORT}`);
});
