const express = require("express");

function validateName(req, res, next) {
  const name = req.body?.name;
  if (typeof name !== "string" || !name.trim() || name.trim().length > 100) {
    return res.status(400).json({ message: "Enter a name of 1 to 100 characters" });
  }
  req.studentName = name.trim();
  next();
}

function sendStudent(res, student) {
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
}

module.exports = function studentRoutes(db) {
  const router = express.Router();
  const records = db.collection("students");
  const projection = { _id: 0, id: "$_id", name: 1 };

  router.param("id", (req, res, next, value) => {
    if (!/^[1-9][0-9]*$/.test(value) || !Number.isSafeInteger(Number(value))) {
      return res.status(400).json({ message: "Use a positive integer ID" });
    }
    req.studentId = Number(value);
    next();
  });

  router.get("/", async (req, res) => {
    res.json(await records.find({}, { projection }).sort({ _id: 1 }).toArray());
  });

  router.get("/:id", async (req, res) => {
    sendStudent(res, await records.findOne({ _id: req.studentId }, { projection }));
  });

  router.post("/", validateName, async (req, res) => {
    // Allocate IDs atomically so deletions and parallel requests cannot reuse one.
    const { value: id } = await db.collection("counters").findOneAndUpdate(
      { _id: "students" }, { $inc: { value: 1 } },
      { upsert: true, returnDocument: "after" }
    );
    const name = req.studentName;
    await records.insertOne({ _id: id, name });
    res.location("/students/" + id).status(201).json({ id, name });
  });

  router.put("/:id", validateName, async (req, res) => {
    const student = await records.findOneAndUpdate(
      { _id: req.studentId }, { $set: { name: req.studentName } },
      { returnDocument: "after", projection }
    );
    sendStudent(res, student);
  });

  router.delete("/:id", async (req, res) => {
    const result = await records.deleteOne({ _id: req.studentId });
    if (!result.deletedCount) return sendStudent(res, null);
    res.json({ message: "Deleted" });
  });

  return router;
};
