# CRUD API (Users, Tasks, Products)

Run migrations and seed, then start the server:

```bash
npm run migrate
node seed.js
npm start
```

Default server: `http://localhost:3000`

## Web UI

A frontend UI is available at `http://localhost:3000` with:
- Tabbed interface for Users, Tasks, and Products
- Create, Read, Update, Delete operations
- Form validation and toast notifications

Users endpoints (examples):

- Get all:
  curl -s http://localhost:3000/users
- Get by id:
  curl -s http://localhost:3000/users/1
- Create:
  curl -s -X POST http://localhost:3000/users -H "Content-Type: application/json" -d '{"name":"Dave","email":"dave@example.com"}'
- Update:
  curl -s -X PUT http://localhost:3000/users/1 -H "Content-Type: application/json" -d '{"name":"Alice Updated","email":"alice@example.com"}'
- Delete:
  curl -s -X DELETE http://localhost:3000/users/1

Tasks endpoints (examples):

- Get all: curl -s http://localhost:3000/tasks
- Create:
  curl -s -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d '{"title":"New Task","description":"desc","user_id":1,"completed":false}'

Products endpoints (examples):

- Get all: curl -s http://localhost:3000/products
- Create:
  curl -s -X POST http://localhost:3000/products -H "Content-Type: application/json" -d '{"name":"Widget","description":"small","price":9.99,"stock":5}'
