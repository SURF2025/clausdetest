const express = require('express');
const app = express();
const users = require('./routes/users');
const tasks = require('./routes/tasks');
const products = require('./routes/products');
const db = require('./db');

app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok' }));

app.use('/users', users);
app.use('/tasks', tasks);
app.use('/products', products);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));

module.exports = app;
