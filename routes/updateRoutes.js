const express = require("express");
const router = express.Router();
const { queryDatabase } = require("../zzzdb");

router.put("/employee/salary/:id", async (req, res) => {
  try {
    await queryDatabase("UPDATE employees SET salary = ? WHERE emp_id = ?", [req.body.salary,req.params.id,]);
    res.json({ message: "Salary updated" });
  }
  catch (err) {
    res.status(500).json(err);
  }
});

router.put("/student/age/:id", async (req, res) => {
  try {
    await queryDatabase("UPDATE students SET age = ? WHERE id = ?", [req.body.age,req.params.id,]);
    res.json({ message: "Age updated" });
  }
  catch (err) {
    res.status(500).json(err);
  }
});

router.put("/student/update/:id", async (req, res) => {
  const { age, department } = req.body;
  try {
    await queryDatabase("UPDATE students SET age = ?, department = ? WHERE id = ?",[age, department, req.params.id]);
    res.json({ message: "Student updated" });
  }
  catch (err) {
    res.status(500).json(err);
  }
});

router.put("/student/classify", async (req, res) => {
  try {
    await queryDatabase(`UPDATE students SET department =
        CASE
          WHEN age < 20 THEN 'Junior'
          WHEN age BETWEEN 20 AND 25 THEN 'Senior'
          ELSE 'Graduate'
        END `);
    res.json({ message: "Departments updated using CASE" });
  }
  catch (err) {
    res.status(500).json(err);
  }
});

router.put("/student/update-from-alumni", async (req, res) => {
  try {
    await queryDatabase(`UPDATE students SET department = (SELECT department FROM alumni WHERE alumni.id = students.id 
      WHERE EXISTS (SELECT 1 FROM alumni WHERE alumni.id = students.id)`);
    res.json({ message: "Updated from alumni table" });
  }
  catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

// curl -X PUT http://localhost:3000/zzzapi/update/employee/salary/101 -H "Content-Type: application/json" -d "{\"salary\":50000}"
// curl -X PUT http://localhost:3000/zzzapi/update/student/age/1 -H "Content-Type: application/json" -d "{\"age\":21}"
