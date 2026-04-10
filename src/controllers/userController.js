const User = require('../models/userModel');
const { userSchema } = require('../validators/userValidator');

async function getAll(req, res) {
  const items = await User.all();
  res.json(items);
}

async function getById(req, res) {
  const item = await User.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
}

async function create(req, res) {
  const { error, value } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const created = await User.create(value);
  res.status(201).json(created);
}

async function update(req, res) {
  const { error, value } = userSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const existing = await User.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const updated = await User.update(req.params.id, value);
  res.json(updated);
}

async function remove(req, res) {
  const existing = await User.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  await User.remove(req.params.id);
  res.status(204).send();
}

module.exports = { getAll, getById, create, update, remove };
