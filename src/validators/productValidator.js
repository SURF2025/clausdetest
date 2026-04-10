const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().min(1).required(),
  description: Joi.string().allow('', null),
  price: Joi.number().precision(2).min(0).required(),
  stock: Joi.number().integer().min(0).required()
});

module.exports = { productSchema };
