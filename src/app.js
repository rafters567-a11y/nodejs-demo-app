const express = require('express');

const app = express();

app.get('/', (req, res) => {
  res.send('Hello from the CI/CD demo app!');
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
