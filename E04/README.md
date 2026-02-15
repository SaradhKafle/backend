# Exercise Set 04 – Advanced Mongoose Features

This repository contains the solutions for **Exercise Set 04**, focusing on advanced Mongoose functionality, including validation, custom validators, virtual properties, instance methods, static methods, and database indexing.

The goal of this exercise was to improve the existing Album API by adding professional-level database validation and model features.

All tasks were implemented using **Node.js (ES modules)**, **Express**, and **MongoDB Atlas**.  
All functionality was tested locally using **Thunder Client**.  
Screenshots are provided as proof of successful execution.

---

## Task 1 – ESLint Configuration

### Description

In this task, ESLint was configured for the E04 project to ensure consistent code quality and detect potential problems in JavaScript files.

### Steps Completed

- Initialized npm project
- Installed ESLint using:

```bash
npm init @eslint/config
```  
- Selected:
  - JavaScript
  - Problems
  - ES Modules
  - Node environment

- Installed required dependencies

- Added lint script to `package.json`:  
```javascript
"scripts": {
  "dev": "nodemon app.js",
  "start": "node app.js",
  "lint": "eslint ."
}
```

- Tested configuration using:
`npm run lint`

### Result
ESLint runs successfully without errors.  

**Screenshot:**
![Task1](screenshots/Task1.png)  

---  


## Task 2 – Schema Validation Rules

### Description

In this task, the Album Mongoose schema was improved by adding detailed validation rules.  
The goal was to ensure that only valid and correctly formatted data can be stored in the database.

### Validation Rules Added

- **artist**
  - Required
  - Minimum 3 characters

- **title**
  - Required
  - Minimum 3 characters

- **trackCount**
  - Must be greater than 0
  - Maximum value of 100

- **releaseYear**
  - Required
  - Minimum value of 1900

- **genre**
  - Must match one of the predefined allowed genres

### Testing

- Valid album → Successfully saved to database
- Invalid album → Returns `400 Bad Request` with detailed validation error messages

### Result

The API now prevents invalid album data from being saved and returns clear error messages when validation fails.

**Screenshots:**
- ![Task2](screenshots/Tas2.1%20Valid.png) 
- ![Task2](screenshots/Task2%20Invalid.png)  

---

## Task 3 – Custom Validator (Release Year)

### Description

In this task, a custom validator was implemented to prevent albums from having a release year in the future.  
This ensures that only realistic and valid release years are accepted by the API.

### Implementation

A custom validation function was added to the `releaseYear` field inside the Album schema:

```javascript
releaseYear: {
  type: Number,
  required: [true, 'Release year is required'],
  min: [1900, 'Release year must be at least 1900'],
  validate: {
    validator: function (year) {
      const currentYear = new Date().getFullYear()
      return year <= currentYear
    },
    message: 'Release year cannot be in the future',
  },
} 
```

### Testing  
- If the release year is greater than the current year → The API returns `400 Bad Request`  
- If the release year is valid → The album is saved successfully  

### Result
The application now dynamically checks the current year and prevents future release years from being stored in the database.   


**Screenshots:**  
- ![Task3](screenshots/Task3.png)    

---

## Task 4 – Virtual Property and Model Methods

### Description

In this task, advanced Mongoose model features were implemented to enhance the Album schema.  
The goal was to add computed properties and reusable model logic using virtual properties, instance methods, and static methods.

---

### 4.1 Virtual Property – ageInYears

A virtual property named `ageInYears` was created to calculate the age of an album dynamically based on the current year and the release year.

#### Implementation

```javascript
albumSchema.virtual('ageInYears').get(function () {
  const currentYear = new Date().getFullYear()
  return currentYear - this.releaseYear
})
```

Virtuals were enabled in schema options:
```javascript
{
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
}
```
### Result  
- When fetching albums using:
`GET /api/albums`

The response includes:
```JSON
"ageInYears": 35
``` 

**Screenshot:**
- ![Task4](screenshots/Task4.1%20age%20in%20years.png) 

--- 

### 4.2 Instance Method – isClassic()

An instance method named `isClassic()` was added to determine whether an album is considered a classic (older than 25 years).

#### Implementation

```javascript
albumSchema.methods.isClassic = function () {
  return this.ageInYears > 25
}
```
The method was tested by logging the result when creating an album:
```javascript
console.log('isClassic:', created.isClassic())
```
### Result
When creating an old album (e.g., release year 1980), the terminal output shows:
`isClassic: true`  

**Screenshot:**
- ![Task4](screenshots/Task4.2%20is%20classic.png)  

--- 

### 4.3 Static Method – findByGenre()

A static method named `findByGenre()` was created to retrieve albums based on their genre.

#### Implementation

```javascript
albumSchema.statics.findByGenre = function (genre) {
  return this.find({ genre })
}
```

A new route was added:
`GET /api/albums/genre/:genre`  

Example request:
`GET /api/albums/genre/Rock`

### Result
The API returns all albums with the specified genre.  

**Screenshot:**
- ![Task4](screenshots/Task4.2%20GET%20genre.png)    

### Overall Result

The Album model now includes:

- A computed virtual property (ageInYears)

- An instance method (isClassic)

- A static method (findByGenre)  

These improvements enhance the reusability, structure, and professionalism of the Mongoose model.  

---  

## Task 5 – Async Custom Validator (Duplicate Prevention)

### Description

In this task, an asynchronous custom validator was implemented to prevent duplicate albums from being stored in the database.  

The validation ensures that no two albums can have the same combination of **artist** and **title**.  
This improves data integrity and prevents duplicate records.

---

### Implementation

A new normalized field called `artistTitle` was introduced to combine the artist and title in lowercase format.

#### Pre-validation Hook

A `pre('validate')` middleware was added to automatically generate the combined field before validation:

```javascript
albumSchema.pre('validate', function (next) {
  const artistNorm = (this.artist || '').trim().toLowerCase()
  const titleNorm = (this.title || '').trim().toLowerCase()
  this.artistTitle = `${artistNorm}:${titleNorm}`
  next()
})
```

**Async Custom Validator**

An asynchronous validator checks whether another album already exists with the same artistTitle: 
```javascript
artistTitle: {
  type: String,
  required: true,
  validate: {
    validator: async function (value) {
      const existing = await this.model('Album').findOne({
        artistTitle: value,
        _id: { $ne: this._id },
      })
      return !existing
    },
    message: 'An album with this artist and title already exists',
  },
}
```


**Unique Index (Additional Safety)**

To further prevent duplicates at the database level, a unique index was added:  
```javascript
albumSchema.index({ artistTitle: 1 }, { unique: true })
```  

### Testing

- First album creation → Saved successfully

- Attempt to create duplicate album → API returns 400 Bad Request

**Example duplicate response:**
```json
{
  "message": "Validation failed",
  "errors": [
    "An album with this artist and title already exists"
  ]
}
``` 
### Result

The API now prevents duplicate albums based on artist and title.  
This ensures stronger data consistency and improves overall database reliability.

**Screenshot:** 
- ![Task5](screenshots/Task5.png)   

## Conclusion

In this exercise set, advanced Mongoose features were implemented to improve the reliability and structure of the Album API.

The project now includes strong schema validation rules, custom validation logic, virtual computed properties, instance methods, and static methods. Additionally, an asynchronous validator and a unique database index were added to prevent duplicate album entries and ensure data integrity.

These improvements make the API more robust, maintainable, and closer to production-level standards. The exercise provided practical experience in applying advanced backend development concepts using Node.js, Express, MongoDB Atlas, and Mongoose.

Overall, this exercise strengthened understanding of database modeling, validation strategies, and advanced Mongoose functionality in real-world backend applications.