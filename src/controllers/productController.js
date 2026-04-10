const Product = require('../models/productModel');
const { productSchema } = require('../validators/productValidator');

async function getAll(req, res) {
  const items = await Product.all();
  res.json(items);
}

async function getById(req, res) {
  const item = await Product.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
}

async function create(req, res) {
  const { error, value } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const created = await Product.create(value);
  res.status(201).json(created);
}

async function update(req, res) {
  const { error, value } = productSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const existing = await Product.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const updated = await Product.update(req.params.id, value);
  res.json(updated);
}

async function remove(req, res) {
  const existing = await Product.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  await Product.remove(req.params.id);
  res.status(204).send();
}

module.exports = { getAll, getById, create, update, remove };
