const express = require("express");
const router = express.Router();
const { queryDatabase } = require("../zzzdb");

/* 1. Delete by ID */
router.delete("/delete/:id", async (req, res) => {
  await queryDatabase("DELETE FROM students WHERE id=?", [req.params.id]);
  res.json({ message: "Student deleted by ID" });
});

/* 2. Delete age < 18 */
router.delete("/delete-underage", async (req, res) => {
  await queryDatabase("DELETE FROM students WHERE age < 18");
  res.json({ message: "Underage students deleted" });
});

/* 3. Delete all rows */
router.delete("/delete-all", async (req, res) => {
  await queryDatabase("DELETE FROM students");
  res.json({ message: "All students deleted" });
});

/* 4. Delete with LIMIT */
router.delete("/delete-age-limit", async (req, res) => {
  await queryDatabase("DELETE FROM students WHERE age > 25 LIMIT 2");
  res.json({ message: "Limited delete done" });
});

/* 5. Delete with ORDER BY */
router.delete("/delete-oldest", async (req, res) => {
  await queryDatabase("DELETE FROM students ORDER BY age DESC LIMIT 1");
  res.json({ message: "Oldest student deleted" });
});

/* 6. Delete using INNER JOIN */
router.delete("/delete-enrolled", async (req, res) => {
  await queryDatabase(`DELETE students FROM students INNER JOIN enrollments ON students.id = enrollments.student_id WHERE 
    enrollments.course_id = 101`);
  res.json({ message: "Enrolled students deleted" });
});

/* 7. Delete using LEFT JOIN */
router.delete("/delete-not-enrolled", async (req, res) => {
  await queryDatabase(`DELETE students FROM students LEFT JOIN enrollments ON students.id = enrollments.student_id
    WHERE enrollments.student_id IS NULL`);
  res.json({ message: "Non-enrolled students deleted" });
});

module.exports = router;

// curl -X DELETE http://localhost:3000/zzzapi/delete/delete/5
// curl -X DELETE http://localhost:3000/zzzapi/delete/delete-underage
