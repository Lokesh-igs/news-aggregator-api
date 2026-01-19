const express = require('express');
const app = express();
const errorHandler = require('./middleware/error.middleware');

app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/news', require('./routes/news.routes'));

app.use(errorHandler);

module.exports = app;
