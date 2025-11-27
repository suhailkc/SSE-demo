import express from 'express';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __dirname = dirname(fileURLToPath(import.meta.url));

// serve the client HTML file
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html')
});

// SSE endpoint
app.get('/events', (req, res) => {
  // required headers
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  // Send a welcome message immediately
  res.write(`data: Connection established ✅\n\n`);

  // Send a message every 2 seconds
  const interval = setInterval(() => {
    const now = new Date().toLocaleTimeString();
    res.write(`data: Current time is ${now}\n\n`)
  }, 2000);

  //When the browser closes the connection
  req.on('close', () => {
    clearInterval(interval);
    console.log('Client disconnected');
  });
});

// start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
})