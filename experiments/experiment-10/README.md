# Experiment 10 — Student Records API with MongoDB and Express

## Aim

Build and test a REST API that stores student records in MongoDB. This extends Experiment 9 by replacing its in-memory array with a database while keeping the same five routes and numeric student IDs.

## Run the project

Install Node.js 22.9 or newer and start MongoDB Community Server on port 27017. From the cloned repository root, run these commands.

```sh
cd experiments/experiment-10
npm ci
npm start
```

Open [the student list](http://127.0.0.1:3000/students). A new database returns `[]`. Press Ctrl+C to stop the server.

The default database is `experiment10`. To change the database or port, copy `.env.example` to `.env` and edit `MONGODB_URI` or `PORT`. Include the database name in the URI. Keep credentials in the ignored `.env` file. This lab runs on localhost and has no authentication. Use fictional student names.

## API reference

| Method | Route | Action | Success |
| --- | --- | --- | --- |
| POST | `/students` | Create a student | 201 |
| GET | `/students` | List students in ID order | 200 |
| GET | `/students/:id` | Read one student | 200 |
| PUT | `/students/:id` | Replace a student’s name | 200 |
| DELETE | `/students/:id` | Delete a student | 200 |

POST and PUT accept JSON with a `name` string of 1–100 characters after trimming. Invalid names and malformed IDs return 400. Missing records return 404. MongoDB allocates numeric IDs using an atomic counter, so deleting a record does not recycle its ID.

## Try it in PowerShell

Keep the server running and open another terminal. The example uses the ID returned by the server, so it also works on a populated database.

```powershell
$url = 'http://127.0.0.1:3000/students'
$student = Invoke-RestMethod -Method Post -Uri $url -ContentType 'application/json' -Body '{"name":"Aarav"}'
$student
Invoke-RestMethod -Uri $url
$item = "$url/$($student.id)"
Invoke-RestMethod -Method Put -Uri $item -ContentType 'application/json' -Body '{"name":"Diya"}'
Invoke-RestMethod -Uri $item
Invoke-RestMethod -Method Delete -Uri $item
```

The first POST in a fresh database returns `{"id":1,"name":"Aarav"}`. To check persistence, restart the server after PUT and repeat the GET before deleting the record. The name should still be Diya.

## Project layout

- `src/server.js` connects to MongoDB and starts the HTTP server.
- `src/app.js` configures request logging, JSON parsing, routes and error handling.
- `src/students.js` validates inputs and reads and writes the students and counters collections.
- `test/students.test.js` tests the API through HTTP using a temporary database.

## Verification

Run `npm test` from this directory with local MongoDB running. The test uses a random database on 127.0.0.1:27017, ignores the application URI and removes its test database afterward. It checks CRUD operations, persistence across an HTTP server restart, invalid requests, missing records and concurrent inserts.
