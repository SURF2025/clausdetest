const Joi = require('joi');

const taskSchema = Joi.object({
  title: Joi.string().min(1).required(),
  description: Joi.string().allow('', null),
  user_id: Joi.number().integer().allow(null),
  completed: Joi.boolean()
});

module.exports = { taskSchema };
