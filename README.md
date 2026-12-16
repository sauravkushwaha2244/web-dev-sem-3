# Web Development - Semester 3 Lab Experiments

A collection of Node.js and browser JavaScript lab experiments covering events, the file system, HTTP servers, REST-style routing, Express, DOM manipulation, and forms.

## Table of Contents
- [Project Structure](#project-structure)
- [Syllabus Coverage](#syllabus-coverage)
- [Prerequisites](#prerequisites)
- [Node.js Experiments](#nodejs-experiments)
  - [Experiment 1: Event Emitter](#experiment-1-event-emitter)
  - [Experiment 2: File System](#experiment-2-file-system)
  - [Experiment 3: Basic HTTP Server](#experiment-3-basic-http-server)
  - [Experiment 4: GraphQL API](#experiment-4-graphql-api)
  - [Experiment 5: CRUD with HTTP Methods](#experiment-5-crud-with-http-methods)
  - [Experiment 6: Express Routing](#experiment-6-express-routing)
- [Assignment 2: Student Events](#assignment-2-student-events)
- [Student API Assignment](#student-api-assignment)
- [Middleware Assignment](#middleware-assignment)
- [Browser Assignments and Classwork](#browser-assignments-and-classwork)
  - [Assignment 1: Quiz Forms](#assignment-1-quiz-forms)
  - [JavaScript Basics](#javascript-basics)
  - [DOM and Events](#dom-and-events)
- [Miscellaneous Files](#miscellaneous-files)
- [Quick Reference](#quick-reference)

---

## Project Structure

- [Assignments](assignments/) contains the quiz forms, student session events, student REST API, and Express middleware assignments.
- [Experiments](experiments/) contains the numbered Node.js labs.
- [Classwork](classwork/) contains JavaScript, DOM and events practice, miscellaneous examples, and reference material.

## Syllabus coverage

| No. | Syllabus topic | Existing work |
| --- | --- | --- |
| 01 | Custom events, DOM-like events, and event loop | [Event emitter and button simulation](experiments/experiment-01-event-emitter/). The event-loop timing exercise is missing. |
| 02 | File CRUD with Node's fs module | [File system examples](experiments/experiment-02-file-system/). Several operations are shown as commented examples. |
| 03 | Basic HTTP server with headers and a status code | [HTTP server](experiments/experiment-03-http-server/). The existing example uses a holiday greeting as its response body. |
| 04 | Basic GraphQL API | [GraphQL student API](experiments/experiment-04-graphql/). |
| 05 | GET, POST, PUT, and DELETE routes | [Node HTTP CRUD](experiments/experiment-05-http-crud/). |
| 06 | Express routes serving separate HTML pages | [Express routing](experiments/experiment-06-express-routing/). |
| 07 | Create studentDB and its students collection | No matching file found. |
| 08 | Run CRUD operations on the students collection | No matching file found. |
| 09 | Build a student REST API with Express and MongoDB | The [Student API Assignment](assignments/api_assignment/) covers Express routes and stores records in memory. The syllabus also requires MongoDB. |
| 10 | Publish the Express and MongoDB project | No matching project found. |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (Express 5 requires Node 18+)
- npm (installed with Node.js)
- A modern web browser (Chrome, Edge, or Firefox) for the browser experiments
- Optional: `curl` or Postman to test the HTTP servers
- Optional: VS Code with the Live Preview extension for the HTML files

From the repository root, run **npm ci** to install the GraphQL dependencies. Run **npm install --prefix experiments** to install the optional nodemon helper. For Experiment 6, run **npm ci --prefix experiments/experiment-06-express-routing**.

Run the Node commands below from the repository root unless the example changes directories.

---

## Node.js Experiments

### Experiment 1: Event Emitter
**Location:** `experiments/experiment-01-event-emitter/`

**Aim:** Create and handle custom events using Node's `EventEmitter`.

**Concepts:** `require('events')`, `.on()`, `.emit()`, extending `EventEmitter` with a class.

**Files:**
| File | Description |
|---|---|
| `eventemitter.js` | `greet` and `exit` events with an argument |
| `exp1.js` | A `Button` class extending `EventEmitter` with `click` and `mouseover` events |

**Run:**
```bash
node experiments/experiment-01-event-emitter/eventemitter.js
node experiments/experiment-01-event-emitter/exp1.js
```

**Expected output:**
```
Hello, Rohit! Welcome to Node.js
Application Closed.
```
```
saurav clicked
saurav hovered
```

---

### Experiment 2: File System
**Location:** `experiments/experiment-02-file-system/`

**Aim:** Perform file operations using synchronous, callback-based, and promise-based approaches.

**Concepts:** `fs` module, `readFile`, `writeFile`, `appendFile`, `unlink`, `mkdir`, `rmdir`, `existsSync`, `fs.promises`, `async/await`, error handling.

**Files:**
| File | Description |
|---|---|
| `sync/fs_sync.js` | Synchronous operations (`*Sync` methods) |
| `async/async_fs.js` | Callback-based operations |
| `async/promises_then_catch.js` | Promise-based operations with `async/await` and `try/catch` |
| `data/` | Sample text files used by the experiment |

**Run:**
```bash
node experiments/experiment-02-file-system/sync/fs_sync.js
node experiments/experiment-02-file-system/async/async_fs.js
node experiments/experiment-02-file-system/async/promises_then_catch.js
```
Or with nodemon scripts from `experiments/`:
```bash
npm run start:exp2-sync
npm run start:exp2-async
npm run start:exp2-promises
```

**Expected output (`fs_sync.js`):**
```
Created
file exists
Deleted
```
Several operations in these files are commented out. Uncomment the section you want to demonstrate (write, read, append, delete).

---

### Experiment 3: Basic HTTP Server
**Location:** `experiments/experiment-03-http-server/http-server.js`

**Aim:** Build a web server with Node's core `http` module and set custom response headers.

**Concepts:** `http.createServer`, request and response objects, `res.setHeader`, `res.end`, `server.listen`.

**Run:**
```bash
node experiments/experiment-03-http-server/http-server.js
```

**Test:**
```bash
curl -i http://localhost:3001
```

**Expected output:** the response body `Happy ganesh chaturthi` with the headers `Content-Type: text/plain` and `X-powered-By: Node-js`. The terminal logs each request received.

---

### Experiment 4: GraphQL API

Run **npm ci** from the repository root, then run **node experiments/experiment-04-graphql/GRAPHQL.js**. Open [GraphiQL on port 4000](http://localhost:4000/graphql) and try the query **{ students { id name } }**. The example stores students in memory.

---


### Experiment 5: CRUD with HTTP Methods
**Location:** `experiments/experiment-05-http-crud/exp5.js`

**Aim:** Handle GET, POST, PUT, and DELETE requests on a single route without a framework.

**Concepts:** HTTP methods, status codes (200, 201, 404), reading the request body from the `data` and `end` events, in-memory data.

**Run:**
```bash
node experiments/experiment-05-http-crud/exp5.js
```
The server starts at `http://localhost:3000`.

**Test:**
```bash
curl http://localhost:3000/data                       # GET
curl -X POST   -d "Hi"  http://localhost:3000/data    # POST
curl -X PUT    -d "New" http://localhost:3000/data    # PUT
curl -X DELETE http://localhost:3000/data             # DELETE
curl http://localhost:3000/other                      # unknown route
```

**Expected output:**
| Request | Status | Response |
|---|---|---|
| `GET /data` | 200 | `Hello World` (initial value) |
| `POST /data` | 201 | `Data created: Hi` |
| `PUT /data` | 200 | `Data updated: New` |
| `DELETE /data` | 200 | `Data deleted` |
| any other route | 404 | `Route not found` |

---

### Experiment 6: Express Routing
**Location:** `experiments/experiment-06-express-routing/`

**Aim:** Serve multiple HTML pages through Express routes.

**Concepts:** Express app and routing, `app.get`, `fs.readFile`, `path.join(__dirname, ...)`, error responses.

**Routes:**
| Route | Page |
|---|---|
| `/` or `/home` | `home.html` |
| `/about` | `about.html` |
| `/contact` | `contact.html` |

**Run:**
```bash
cd experiments/experiment-06-express-routing
npm install
node server.js
```
Open `http://localhost:3000` in a browser. The Home page links to About and Contact, and each of those links back to Home. If a file cannot be read, the server responds with a 500 error message.

---

## Assignment 2: Student Events
**Location:** `assignments/assignment-02-student-events/assignment2.js`

**Aim:** Model a student session using custom events.

**Run:**
```bash
node assignments/assignment-02-student-events/assignment2.js
```

**Expected output:**
```
Student logged successfully
Assignment Submitted
Student logged Out
Exiting application
```

---

## Student API Assignment

The Express app lists, adds, updates, and deletes student records. It also supports looking up a student by ID. Records are stored in memory and reset when the server restarts.

Run from the repository root:

~~~bash
npm ci --prefix assignments/api_assignment
node assignments/api_assignment/server.js
~~~

Open [the students endpoint](http://localhost:3000/students). Experiments 5 and 6 also use port 3000. Run one server at a time.

Source: [Vatsal Dubey's api_assignment](https://github.com/vatsaldubeywk-sys/web-dev-sem-3/tree/11f5e3f7360817d2c23a78af0fe361ab5855dd2b/api_assignment).

---


## Middleware Assignment

The [Express middleware assignment](assignments/middleware/) logs request methods and URLs, serves static CSS, and returns a custom 404 page.

Run from the repository root:

~~~bash
npm ci --prefix assignments/middleware
npm start --prefix assignments/middleware
~~~

Open [the home page](http://localhost:3000/). Stop any other app using port 3000 before starting the server.

Source: [Rohit-B07's Assignment 3](https://github.com/Rohit-B07/CSE-DS-SEM-3-FSD/tree/36e41dace9ba16749ec51545283395450255a13d/FSD%20Assignment/Assignment-3).

---


## Browser Assignments and Classwork

Open each HTML file directly in a browser, or use the VS Code Live Preview extension. Open the browser console (F12) to see logged output.

### Assignment 1: Quiz Forms
**Location:** `assignments/assignment-01-quiz-forms/`

**Aim:** Build a multi-page quiz using HTML forms, CSS, and JavaScript events.

**Files:**
| File | Description |
|---|---|
| `form.html` | Student details form (name, roll no, section, email); opens the first question |
| `q1.html` to `q5.html` | Five multiple-choice questions, one per page |
| `assignment.css` | Shared styling |
| `form1.js` | Button click handlers that open question pages |

**How to use:**
1. Open `form.html` and fill in all fields.
2. Click Submit to open Question 1 in a new tab.
3. Select an answer (the chosen option is highlighted) and submit to move to the next question.
4. Question 5 shows a confirmation alert when submitted.

**Concepts:** form validation (`required`), radio buttons, `keydown` and `keyup` listeners, `classList`, `window.open`, `preventDefault`.

---

### JavaScript Basics
**Location:** `classwork/js-basics/`

| Folder | Aim | How to use |
|---|---|---|
| `intro/` | Variables, functions, `document.write`, `prompt` | Open `intro.html`, `functions.html`, or `functions_advanced.html` |
| `calculator/` | Take two numbers and an operation, then compute | Open `calculator.html` and answer the prompts |
| `forms/` | Keyboard events on inputs | Type a colour name in an input; the background changes on keydown, keyup, and keypress |
| `tic-tac-toe/` | Click and right-click events | Left-click places X, right-click places O |
| `window-events/` | `load`, `DOMContentLoaded`, `resize`, `scroll`, and `window.open` | Open the console, resize or scroll the page, and use the Open, Close, and Move window buttons |

---

### DOM and Events
**Location:** `classwork/dom-and-events/`

| Folder | File | Aim | How to use |
|---|---|---|---|
| `dom-basics/` | `dom.html`, `dom2.html` | Select and style elements | Open the page and check the console; `dom2.html` logs children and colours the second one orange |
| `event-handling/` | `mouseevents.html` | Mouse events | Double-click the owl, click the prayer image, hover over the river, move the mouse off the photoshop image |
| `event-handling/` | `event_handler.html` | `mouseenter` and `mouseleave` | Hover over BOX1 to change BOX2's colour |
| `event-handling/` | `window_event.html` | Open, close, and move a window | Use the three buttons |
| `keyboard-events/` | `keyboard.html` | Keyboard events | Type a colour name in the inputs to change the form background |

---

## Miscellaneous Files
**Location:** `classwork/misc/`

Practice scripts used while learning: file system practice (`exp2.js`, `new.js`), an event-based DOM simulator (`domsimulator.js`), a prompt-based calculator (`first.html`), and function scope practice (`second.html`).

---

## Quick Reference

| Experiment | Command | Port |
|---|---|---|
| Exp 1: Event Emitter | `node experiments/experiment-01-event-emitter/eventemitter.js` | - |
| Exp 2: File System | `node experiments/experiment-02-file-system/sync/fs_sync.js` | - |
| Exp 3: HTTP Server | `node experiments/experiment-03-http-server/http-server.js` | 3001 |
| Exp 4: GraphQL | `node experiments/experiment-04-graphql/GRAPHQL.js` | 4000 |
| Exp 5: CRUD Server | `node experiments/experiment-05-http-crud/exp5.js` | 3000 |
| Exp 6: Express | `cd experiments/experiment-06-express-routing && node server.js` | 3000 |
| Assignment 2 | `node assignments/assignment-02-student-events/assignment2.js` | - |

**Tips**
- Exp 5 and Exp 6 both use port 3000, so stop one server before starting the other.
- Press `Ctrl + C` to stop a running server.
- Use `npm run dev` inside `experiments/` to run nodemon on the watched folders.

## Tech Stack
Node.js, Express 5, HTML5, CSS3, JavaScript (ES6+), nodemon

## License
ISC
