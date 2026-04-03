const express = require('express');
const os = require('os');

const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`Hello from Dockerized Node.js App!\nRunning on hostname: ${os.hostname()}`);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', time: new Date() });
});

app.listen(port, () => {
  console.log(`Application successfully started and listening on port ${port}`);
});
