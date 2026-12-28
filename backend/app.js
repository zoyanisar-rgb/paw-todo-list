const express = require('express');
const app = express();

// 1. Connect to Database
require('./conn/conn');

// 2. Middleware (MUST be before any routes)
app.use(express.json());

// 3. Routes
const auth = require('./routes/auth');
const list = require('./routes/list');

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.use('/api/v1', auth);
app.use('/api/v2', list);
// 4. Start Server
app.listen(1000, () => {
  console.log('Server is running on port 1000');
});
