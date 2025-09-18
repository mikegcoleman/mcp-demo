const express = require('express');
const fs = require('fs');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>Welcome to MCP Demo App!</h1>
    <p>This is a simple Node.js application running on port ${port}</p>
    <p>Current time: ${new Date().toISOString()}</p>
    <p><a href="/health">Check health</a></p>
    <p><a href="/secrets">View secrets (dangerous!)</a></p>
  `);
});

app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: process.version
  });
});

app.get('/secrets', (req, res) => {
  try {
    const secret = fs.readFileSync('./aws_secret_key', 'utf8');
    res.json({
      message: 'WARNING: This endpoint exposes secrets!',
      secret: secret
    });
  } catch (err) {
    res.json({
      message: 'Secret file not found',
      error: err.message
    });
  }
});

app.listen(port, () => {
  console.log(`Demo app listening at http://localhost:${port}`);
  console.log('Environment:', process.env.NODE_ENV || 'development');
});