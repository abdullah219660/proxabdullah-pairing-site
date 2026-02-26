const express = require('express');
const app = express();
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 8000;
const __path = process.cwd();

require('events').EventEmitter.defaultMaxListeners = 500;

// ✅ Middleware FIRST
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Routes
let code = require('./pair');
app.use('/code', code);

app.get('/pair', (req, res) => {
  res.sendFile(__path + '/pair.html');
});

app.get('/', (req, res) => {
  res.sendFile(__path + '/pair.html');
});

// ✅ Server start
app.listen(PORT, () => {
  console.log(`
Don't Forget To Give Star PROxABDULLAH-MD ⭐
Server running on http://localhost:${PORT}
`);
});

module.exports = app;