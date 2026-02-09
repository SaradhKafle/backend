# Exercise Set 03 – MongoDB and Mongoose

This repository contains the solutions for **Exercise Set 03**, focusing on MongoDB Atlas, Mongoose, and database-driven backend development.

The exercise introduces persistent data storage using MongoDB, CLI interaction with a database, and refactoring an existing API to use Mongoose-based CRUD operations.

All tasks were implemented using **Node.js (ES modules)** and tested locally. Screenshots are provided as evidence of successful execution.

---

## Task 1 – MongoDB Atlas setup

**Description:**  
A free MongoDB Atlas cluster was created to enable cloud-based database storage.

**Steps completed:**
- Registered an account on MongoDB Atlas
- Created a free shared cluster
- Configured database user and network access
- Generated a Node.js connection string for application use

**Result:**  
MongoDB Atlas cluster is running and accessible using a secure connection string.

![Task1](screenshots/Task1%20Mongobd.png)

---

## Task 2 – Create database and collection

**Description:**  
A new database and collection were created directly in MongoDB Atlas.

**Steps completed:**
- Created a new database (`BackendTask1DB`)
- Created a `todos` collection
- Inserted multiple todo documents manually
- Used fields:
  - `description` (string)
  - `completed` (boolean)

**Result:**  
Todo documents are stored persistently in MongoDB Atlas.

![Task2](screenshots/Task2.png)

---

## Task 3 – CLI application with MongoDB

**Description:**  
A Node.js command-line application was created to interact with MongoDB using Mongoose.

The application allows:
- Adding a name (firstname, lastname) to the database
- Listing all stored names when no arguments are provided

**Technologies used:**
- Mongoose
- Yargs
- dotenv
- MongoDB Atlas

**Steps completed:**
- Created a Mongoose schema and model
- Connected to MongoDB using environment variables
- Implemented CLI commands:
  - `node mongodb_names.js add Firstname Lastname`
  - `node mongodb_names.js` (list all)

**Commands used:**
```bash
node mongodb_names.js add Saradh Kafle
node mongodb_names.js
```

![Task3](screenshots/Task3.1.png)  
![Task3](screenshots/Task3.2.png)   


---

## Task 4 – Refactor album API with Mongoose

**Description:**  
The album API from previous exercises was refactored to use **MongoDB Atlas** and **Mongoose** instead of an in-memory array or JSON file. The API now stores data persistently in a MongoDB database.

**Routes implemented:**
- POST `/api/albums` → Create a new album
- GET `/api/albums` → Retrieve all albums
- GET `/api/albums/:id` → Retrieve a single album by ID
- PUT `/api/albums/:id` → Update an existing album
- DELETE `/api/albums/:id` → Delete an album

**Steps completed:**
- Created a Mongoose schema and model for albums
- Connected the application to MongoDB Atlas using environment variables
- Refactored controller logic to use Mongoose CRUD methods
- Tested all endpoints using Thunder Client

**Command used:**
```bash
npm start
```

**POST – Create album**
![Task4_POST](screenshots/Task4.1.png)

**GET – Retrieve albums**
![Task4_GET](screenshots/Task4.2.png)

**PUT – Update album**
![Task4_PUT](screenshots/Task4.3.png)

**DELETE – Delete album**
![Task4_DELETE](screenshots/Task4.4.png)

**MongoDB Atlas – Database proof**
![Task4_Atlas](screenshots/Task4.5.png)

---

## Conslusion  

In this exercise set, core backend development concepts using **Node.js**, **MongoDB Atlas**, and **Mongoose** were practiced.

The tasks covered setting up a cloud-based MongoDB database, creating and managing collections, and working with persistent data instead of in-memory storage. A command-line application was implemented to interact with the database, which demonstrated how backend applications can handle user input and store data programmatically.

Finally, an existing REST API was refactored to use MongoDB with Mongoose, enabling full CRUD functionality with real database persistence. These exercises provided practical experience in database integration, data modeling, and building scalable backend APIs using Node.js.

