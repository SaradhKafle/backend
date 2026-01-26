# Exercise set 01 – Node.js Fundamentals

This repository contains the solutions for **Exercise Set 01**, focusing on Node.js fundamentals, built-in modules, file system operations, and creating a simple HTTP API server using ES modules.

All tasks were implemented using **Node.js (ES modules)** and tested locally. Screenshots are provided as evidence of successful execution.

---  

## Task 1 – Environment setup and first steps  

**Description:**  
Node.js LTS was installed and verified using the terminal. A simple JavaScript file was created and executed to confirm that Node.js works correctly.  

**Steps completed:**
- Installed Node.js LTS
- Verified installation using `node -v` and `npm -v`
- Created and executed `hello.js`

**Command used:**
```bash
node hello.js
```   

![Task1](screenshots/Task1.png)  

**Self-assessment Task1 2/2 points**  


## Task 2 – Exploring the Node.js environment

**Description:**
The Node.js `process` object was used to display information about the runtime environment.   

**Information displayed:**
- Node.js version 
- Current working directory
- Operating system platform
- Process ID
- Environment variables (`PATH`, `HOME`)  

**Command used:**
```bash
node environment.js
```   

![Task2](screenshots/Task2.png)  

**Self-assessment Task2 3/3 points**   

## Task 3 – Working with built-in modules 

**Description:** 
The built-in os module was used to collect system information. ES modules were enabled using package.json.  

**Information retrieved:** 

- System uptime (seconds)
- Total memory (MB)
- Platform
- CPU architecture
- Number of CPU cores  

**Command used:**  
```bash
npm start
```  

![Task3](screenshots/Task3.png)   

**Self-assessment Task3 4/4 points**  

## Task 4 – File system operations  

**Description:**  
The fs/promises module was used to perform asynchronous file operations.

**Operations performed:**  

- Created a file called output.txt
- Wrote name, date, and time to the file
- Read the file contents and printed them to the console
- Error handling implemented using try/catch  

**Command used:**   
```bash
npm run dev
```  

![Task4](screenshots/Task4.png)    

**Self-assessment Task4 3/3 points**


## Task 5 – First JSON API with modules  

**Description:**  
A simple HTTP server was created using Node.js built-in http module. System-related logic was separated into a reusable module.  

**Implemented routes:**  

- `/api/system` – returns system information as JSON
- `/api/time` – returns current time (ISO and Unix timestamp)
- landing page with links to API endpoints  

**Server start command:**  
```bash
npm start
```  

**Screenshots:**  

Server running in terminal

![Task5](screenshots/Task5_1.png)  

API endpoints and landing page    

![Task5](screenshots/Task5_local_host_system_info_time.png)    

**Self-assessment Task5 5/5 points**  

**Self-assessment Exercise Set 1 17/17 points**  

## Conclusion

This exercise set provided a practical introduction to Node.js fundamentals.  
All tasks were completed successfully using ES modules and built-in Node.js libraries.  

Through these exercises, basic skills such as working with the Node.js runtime environment, using system and file system modules, and creating a simple HTTP API server were practiced. The tasks helped build a solid foundation for backend development with Node.js.  