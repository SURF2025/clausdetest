process.env.NODE_ENV = 'test';

const request = require('supertest');
const fs = require('fs');
const path = require('path');

const knexConfig = require('../knexfile');
const knex = require('knex')(knexConfig.test);
const app = require('../src/app');

beforeAll(async () => {
  // ensure fresh test DB
  const dbFile = path.resolve(__dirname, '..', 'db', 'test.sqlite3');
  try { fs.unlinkSync(dbFile); } catch (e) {}
  await knex.migrate.latest();
  await knex('users').insert([
    { name: 'Test A', email: 'a@test.local' },
    { name: 'Test B', email: 'b@test.local' }
  ]);
});

afterAll(async () => {
  await knex.migrate.rollback();
  await knex.destroy();
  // close app DB connection
  try { await require('../src/db').destroy(); } catch (e) {}
});

test('GET /users returns seeded users', async () => {
  const res = await request(app).get('/users').expect(200);
  expect(Array.isArray(res.body)).toBe(true);
  expect(res.body.length).toBeGreaterThanOrEqual(2);
});

test('POST /users creates a user', async () => {
  const payload = { name: 'New', email: 'new@test.local' };
  const res = await request(app).post('/users').send(payload).expect(201);
  expect(res.body).toMatchObject({ name: payload.name, email: payload.email });
});

test('GET /users/:id returns a user', async () => {
  const list = await request(app).get('/users').expect(200);
  const id = list.body[0].id;
  const res = await request(app).get(`/users/${id}`).expect(200);
  expect(res.body.id).toBe(id);
});

test('PUT /users/:id updates a user', async () => {
  const list = await request(app).get('/users').expect(200);
  const id = list.body[0].id;
  const res = await request(app).put(`/users/${id}`).send({ name: 'Updated', email: list.body[0].email }).expect(200);
  expect(res.body.name).toBe('Updated');
});

test('DELETE /users/:id removes a user', async () => {
  const create = await request(app).post('/users').send({ name: 'ToDelete', email: 'del@test.local' }).expect(201);
  const id = create.body.id;
  await request(app).delete(`/users/${id}`).expect(204);
  await request(app).get(`/users/${id}`).expect(404);
});
