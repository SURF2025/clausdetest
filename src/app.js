const express = require('express');
const path = require('path');
const users = require('./routes/users');
const tasks = require('./routes/tasks');
const products = require('./routes/products');

const app = express();
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

app.use('/users', users);
app.use('/tasks', tasks);
app.use('/products', products);

module.exports = app;
