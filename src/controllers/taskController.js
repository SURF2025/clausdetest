const Task = require('../models/taskModel');
const { taskSchema } = require('../validators/taskValidator');

async function getAll(req, res) {
  const items = await Task.all();
  res.json(items);
}

async function getById(req, res) {
  const item = await Task.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
}

async function create(req, res) {
  const { error, value } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const created = await Task.create(value);
  res.status(201).json(created);
}

async function update(req, res) {
  const { error, value } = taskSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.message });
  const existing = await Task.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  const updated = await Task.update(req.params.id, value);
  res.json(updated);
}

async function remove(req, res) {
  const existing = await Task.findById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Not found' });
  await Task.remove(req.params.id);
  res.status(204).send();
}

module.exports = { getAll, getById, create, update, remove };
