const express = require('express');
const app = express();
const port = 3000;

app.get('/', (_req, res) => {
  res.send('🚀 Hello from Docker Multistage Build!');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});

