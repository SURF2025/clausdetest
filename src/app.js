const express = require('express');
const users = require('./routes/users');
const tasks = require('./routes/tasks');
const products = require('./routes/products');

const app = express();
app.use(express.json());

app.get('/', (req, res) => res.json({ status: 'ok' }));

app.use('/users', users);
app.use('/tasks', tasks);
app.use('/products', products);

module.exports = app;
