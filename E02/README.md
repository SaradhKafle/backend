# Exercise Set 02 – Express Framework Foundations

This repository contains the solutions for **Exercise Set 02**, focusing on Express.js fundamentals, RESTful APIs, routing, middleware, and frontend integration.

All tasks were implemented using **Node.js (ES modules)** and tested locally. Screenshots are provided as evidence of successful execution.

---

## Task 1 – Express setup and first route

**Description:**  
A basic Express server was created with two routes:  

- `/` → Welcome message with my name  
- `/health` → JSON with server status, timestamp, and uptime  

**Steps completed:**
- Initialized npm project and installed Express  
- Configured `package.json` for ES modules and scripts  
- Created `app.js` with the two routes  
- Tested server on `localhost:3000`  

**Command used:**
```bash
npm run dev
```  
![Task1](screenshots/Task1.png)

## Task 2 – Multiple routes and route parameters

**Description:**  

Extended the server with multiple routes using Express:

- `/api/users` → Returns all users

- `/api/users/:id` → Returns user by ID (404 if not found)

- `/api/echo/:message` → Returns the message parameter

- `/contact` → Contact information in HTML

**Steps completed:**  

- Created sample user data array

- Implemented route parameters and error handling

- Tested all routes in browser/terminal

**Command used:**
```bash
npm run dev
```  
![Task2](screenshots/Task2.png)

## Task 3 – Working with JSON and Static Files

**Description:**
Added middleware for JSON parsing and serving static files. Created a simple frontend for testing.

**Steps completed:**

- Added `express.json()` middleware

- Created `public/index.html` with form to test API

- Implemented POST `/api/users` to add new users

- Tested with browser and fetch API

**Command used:**
```bash
npm run dev
```  
![Task3](screenshots/Task3.png)

## Task 4 – Album API (CRUD operations)

**Description:**  
Implemented a music album collection API using a JSON file as data storage.

**Routes implemented:**
- GET `/albums` → Get all albums
- GET `/albums/:id` → Get album by ID
- POST `/albums` → Add a new album
- PUT `/albums/:id` → Update album
- DELETE `/albums/:id` → Delete album

**Steps completed:**
- Created `data/albums.json` with sample album data
- Implemented CRUD routes in `app.js`
- Tested all endpoints in browser/Postman

**Command used:**
```bash
npm run dev
```  
![Task4](screenshots/Task4.png)


## Task 5 – Router and controllers

**Description:**  
Refactored album API using **Express Router** and **controllers**.

**Steps completed:**
- Created `controllers/albums.js` for CRUD logic
- Created `routes/albums.js` for route definitions
- Mounted router in `app.js`
- Verified all routes function correctly

**Command used:**
```bash
npm run dev
```

![Task5](screenshots/Task5.png)

## Task 6 – Middleware

**Description:**  
Added custom middlewares:

- **Request logger** → Logs all requests with timestamp  
- **Debug mode** → DELETE `/albums/:id` requires `?debug=true` query  

**Steps completed:**
- Created `middlewares/debug.js`  
- Applied logger globally and debug middleware to `DELETE` route  
- Tested logging and debug protection  

**Command used:**
```bash
npm run dev
```  
![Task6](screenshots/Task6.png)

## Task 7 – Frontend Integration

**Description:**  
Built a simple web interface to interact with the album API.

**Features implemented:**
- Display all albums in a list  
- Add new albums via a form  
- Delete albums (debug mode required)  

**Steps completed:**
- Created `public/index.html` with fetch API for frontend interactions  
- Served static files via Express  
- Verified add, delete, and display functionalities  

**Command used:**
```bash
npm run dev
```  
![Task7](screenshots/Task7.png)

## Project Structure

Task456/
│ app.js
│ package.json
│ package-lock.json
├─ controllers/
│ └─ albums.js
├─ routes/
│ └─ albums.js
├─ middlewares/
│ └─ debug.js
├─ data/
│ └─ albums.json
└─ public/
└─ index.html


**Open in browser:**

- `http://localhost:3000` → Homepage
- `http://localhost:3000/index.html` → Frontend UI
- `http://localhost:3000/albums` → JSON API output

## Conclusion

All tasks (1–7) have been completed and tested successfully.  
Middleware, routing, CRUD operations, and frontend integration are working as expected. Screenshots provide evidence of execution.