# Web Development - Semester 3 Lab Experiments

A collection of Node.js and browser JavaScript lab experiments covering events, the file system, HTTP servers, REST-style routing, Express, DOM manipulation, and forms.

## Table of Contents
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Node.js Experiments](#nodejs-experiments)
  - [Experiment 1: Event Emitter](#experiment-1-event-emitter)
  - [Experiment 2: File System](#experiment-2-file-system)
  - [Experiment 3: Basic HTTP Server](#experiment-3-basic-http-server)
  - [Experiment 5: CRUD with HTTP Methods](#experiment-5-crud-with-http-methods)
  - [Experiment 6: Express Routing](#experiment-6-express-routing)
  - [Assignment 2: Student Events](#assignment-2-student-events)
- [Browser Experiments](#browser-experiments)
  - [Assignment 1: Quiz Forms](#assignment-1-quiz-forms)
  - [JavaScript Basics](#javascript-basics)
  - [DOM and Events](#dom-and-events)
- [Miscellaneous Files](#miscellaneous-files)
- [Quick Reference](#quick-reference)

> **Note:** Experiment 4 is not included in this repository.

---

## Project Structure

```
web-dev-sem-3-main/
|-- assignment-2/
|   `-- assignment2.js              # Student session events
|-- exp5/
|   `-- exp5.js                     # CRUD server (GET/POST/PUT/DELETE)
|-- experiment-6/
|   |-- server.js                   # Express server
|   |-- home.html
|   |-- about.html
|   |-- contact.html
|   `-- package.json
`-- web-dev-sem-3/
    |-- exp1-event-emitter/         # Experiment 1
    |-- exp2-file-system/           # Experiment 2 (sync, async, promises)
    |-- exp-3-https/                # Experiment 3
    |-- assignment_1/               # Quiz forms (HTML, CSS, JS)
    |-- js-basics/                  # Intro, calculator, forms, tic-tac-toe, window events
    |-- dom-and-events/             # DOM basics, mouse, keyboard, window events
    |-- misc/                       # Practice scripts
    |-- nodemon.json
    `-- package.json
```

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (Express 5 requires Node 18+)
- npm (installed with Node.js)
- A modern web browser (Chrome, Edge, or Firefox) for the browser experiments
- Optional: `curl` or Postman to test the HTTP servers
- Optional: VS Code with the Live Preview extension for the HTML files

Install dependencies for the project root (adds `nodemon`):

```bash
cd web-dev-sem-3
npm install
```

Install dependencies for Experiment 6 (adds `express`):

```bash
cd experiment-6
npm install
```

---

## Node.js Experiments

### Experiment 1: Event Emitter
**Location:** `web-dev-sem-3/exp1-event-emitter/`

**Aim:** Create and handle custom events using Node's `EventEmitter`.

**Concepts:** `require('events')`, `.on()`, `.emit()`, extending `EventEmitter` with a class.

**Files:**
| File | Description |
|---|---|
| `eventemitter.js` | `greet` and `exit` events with an argument |
| `exp1.js` | A `Button` class extending `EventEmitter` with `click` and `mouseover` events |

**Run:**
```bash
node web-dev-sem-3/exp1-event-emitter/eventemitter.js
node web-dev-sem-3/exp1-event-emitter/exp1.js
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
**Location:** `web-dev-sem-3/exp2-file-system/`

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
node web-dev-sem-3/exp2-file-system/sync/fs_sync.js
node web-dev-sem-3/exp2-file-system/async/async_fs.js
node web-dev-sem-3/exp2-file-system/async/promises_then_catch.js
```
Or with nodemon scripts from `web-dev-sem-3/`:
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
**Location:** `web-dev-sem-3/exp-3-https/https-server.js`

**Aim:** Build a web server with Node's core `http` module and set custom response headers.

**Concepts:** `http.createServer`, request and response objects, `res.setHeader`, `res.end`, `server.listen`.

**Run:**
```bash
node web-dev-sem-3/exp-3-https/https-server.js
```

**Test:**
```bash
curl -i http://localhost:3001
```

**Expected output:** the response body `Happy ganesh chaturthi` with the headers `Content-Type: text/plain` and `X-powered-By: Node-js`. The terminal logs each request received.

---

### Experiment 5: CRUD with HTTP Methods
**Location:** `exp5/exp5.js`

**Aim:** Handle GET, POST, PUT, and DELETE requests on a single route without a framework.

**Concepts:** HTTP methods, status codes (200, 201, 404), reading the request body from the `data` and `end` events, in-memory data.

**Run:**
```bash
node exp5/exp5.js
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
**Location:** `experiment-6/`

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
cd experiment-6
npm install
node server.js
```
Open `http://localhost:3000` in a browser. The Home page links to About and Contact, and each of those links back to Home. If a file cannot be read, the server responds with a 500 error message.

---

### Assignment 2: Student Events
**Location:** `assignment-2/assignment2.js`

**Aim:** Model a student session using custom events.

**Run:**
```bash
node assignment-2/assignment2.js
```

**Expected output:**
```
Student logged successfully
Assignment Submitted
Student logged Out
Exiting application
```

---

## Browser Experiments

Open each HTML file directly in a browser, or use the VS Code Live Preview extension. Open the browser console (F12) to see logged output.

### Assignment 1: Quiz Forms
**Location:** `web-dev-sem-3/assignment_1/`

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
**Location:** `web-dev-sem-3/js-basics/`

| Folder | Aim | How to use |
|---|---|---|
| `intro/` | Variables, functions, `document.write`, `prompt` | Open `intro.html`, `functions.html`, or `functions_advanced.html` |
| `calculator/` | Take two numbers and an operation, then compute | Open `calculator.html` and answer the prompts |
| `forms/` | Keyboard events on inputs | Type a colour name in an input; the background changes on keydown, keyup, and keypress |
| `tic-tac-toe/` | Click and right-click events | Left-click places X, right-click places O |
| `window-events/` | `load`, `DOMContentLoaded`, `resize`, `scroll`, and `window.open` | Open the console, resize or scroll the page, and use the Open, Close, and Move window buttons |

---

### DOM and Events
**Location:** `web-dev-sem-3/dom-and-events/`

| Folder | File | Aim | How to use |
|---|---|---|---|
| `dom-basics/` | `dom.html`, `dom2.html` | Select and style elements | Open the page and check the console; `dom2.html` logs children and colours the second one orange |
| `event-handling/` | `mouseevents.html` | Mouse events | Double-click the owl, click the prayer image, hover over the river, move the mouse off the photoshop image |
| `event-handling/` | `event_handler.html` | `mouseenter` and `mouseleave` | Hover over BOX1 to change BOX2's colour |
| `event-handling/` | `window_event.html` | Open, close, and move a window | Use the three buttons |
| `keyboard-events/` | `keyboard.html` | Keyboard events | Type a colour name in the inputs to change the form background |

---

## Miscellaneous Files
**Location:** `web-dev-sem-3/misc/`

Practice scripts used while learning: file system practice (`exp2.js`, `new.js`), an event-based DOM simulator (`domsimulator.js`), a prompt-based calculator (`first.html`), and function scope practice (`second.html`).

---

## Quick Reference

| Experiment | Command | Port |
|---|---|---|
| Exp 1: Event Emitter | `node web-dev-sem-3/exp1-event-emitter/eventemitter.js` | - |
| Exp 2: File System | `node web-dev-sem-3/exp2-file-system/sync/fs_sync.js` | - |
| Exp 3: HTTP Server | `node web-dev-sem-3/exp-3-https/https-server.js` | 3001 |
| Exp 5: CRUD Server | `node exp5/exp5.js` | 3000 |
| Exp 6: Express | `cd experiment-6 && node server.js` | 3000 |
| Assignment 2 | `node assignment-2/assignment2.js` | - |

**Tips**
- Exp 5 and Exp 6 both use port 3000, so stop one server before starting the other.
- Press `Ctrl + C` to stop a running server.
- Use `npm run dev` inside `web-dev-sem-3/` to run nodemon on the watched folders.

## Tech Stack
Node.js, Express 5, HTML5, CSS3, JavaScript (ES6+), nodemon

## License
ISC
