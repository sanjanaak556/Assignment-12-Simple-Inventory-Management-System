# Inventory API Project

A simple Node.js and Express API to manage inventory items.  
You can create, read, update, and delete items.

---

## Installation
Install dependencies using `npm install` and start the server with `npm start`(using **Nodemon** for automatic reloads).  
The server runs on `http://localhost:3000`.

---

## API Endpoints

| Method | Endpoint       | Action                        |
|--------|----------------|-------------------------------|
| GET    | /items         | Get all items                 |
| GET    | /items/:id     | Get one item by ID            |
| POST   | /items         | Add a new item                |
| PUT    | /items/:id     | Update an item completely     |
| PATCH  | /items/:id     | Update an item partially      |
| DELETE | /items/:id     | Delete an item                |

---

## Notes
- Use JSON data for POST, PUT, and PATCH requests.  
- Item IDs are generated automatically.  
- Nodemon is used for auto-reloading during development.

---

## Testing
You can test the API using **Postman** or any API client.
