// server.js
const express = require('express');
const app = express();

// Root endpoint (opsional)
app.get('/', (req, res) => {
  res.send('Request Header Parser Microservice');
});

// Endpoint /api/whoami
app.get('/api/whoami', (req, res) => {
  // Mendapatkan IP address
  const ipaddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

  // Mendapatkan bahasa yang dipilih browser
  const language = req.headers['accept-language'];

  // Mendapatkan informasi software (user-agent)
  const software = req.headers['user-agent'];

  res.json({
    ipaddress,
    language,
    software
  });
});

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
