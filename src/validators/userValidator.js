const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string().min(1).required(),
  email: Joi.string().email({ tlds: { allow: false } }).required()
});

module.exports = { userSchema };
