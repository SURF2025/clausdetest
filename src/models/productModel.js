const db = require('../db');

const table = 'products';

module.exports = {
  all() { return db(table).select('*'); },
  findById(id) { return db(table).where({ id }).first(); },
  create(data) { return db(table).insert(data).then(ids => this.findById(ids[0])); },
  update(id, data) { return db(table).where({ id }).update(data).then(() => this.findById(id)); },
  remove(id) { return db(table).where({ id }).del(); }
};
