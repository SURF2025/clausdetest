const knex = require('knex');
const config = require('./knexfile');
const db = knex(config.development);

async function seed() {
  await db.migrate.latest();

  await db('users').del();
  await db('tasks').del();
  await db('products').del();

  const userIds = await db('users').insert([
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
    { name: 'Carol', email: 'carol@example.com' }
  ]).then(ids => ids);

  await db('tasks').insert([
    { title: 'Buy milk', description: '2 liters', user_id: 1 },
    { title: 'Do laundry', description: '', user_id: 2 },
    { title: 'Write report', description: 'Monthly report', user_id: 3 }
  ]);

  await db('products').insert([
    { name: 'Notebook', description: '200 pages', price: 3.5, stock: 10 },
    { name: 'Pen', description: 'Blue ink', price: 1.2, stock: 50 }
  ]);

  console.log('Seed complete');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
