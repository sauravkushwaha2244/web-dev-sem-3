let students = [
  { id: 1, name: "Aarav" },
  { id: 2, name: "Diya" },
];

function api(app) {
  app.get("/students", (req, res) => {
    res.json(students);
  });

  app.get("/students/:id", (req, res) => {
    const student = students.find((s) => s.id == req.params.id);
    res.json(student);
  });

  app.post("/students", (req, res) => {
    const student = { id: students.length + 1, name: req.body.name };
    students.push(student);
    res.json(student);
  });

  app.put("/students/:id", (req, res) => {
    const student = students.find((s) => s.id == req.params.id);
    student.name = req.body.name;
    res.json(student);
  });

  app.delete("/students/:id", (req, res) => {
    students = students.filter((s) => s.id != req.params.id);
    res.json({ message: "Deleted" });
  });
}

module.exports = api;