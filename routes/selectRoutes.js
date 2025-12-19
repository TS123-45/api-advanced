const express = require("express");
const router = express.Router();
const { queryDatabase } = require("../zzzdb");

/* BASIC SELECT */
router.get("/students", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students"));
});

router.get("/students/name-age", async (req, res) => {
  res.json(await queryDatabase("SELECT name, age FROM students"));
});

/* WHERE */
router.get("/students/age-above-20", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE age > 20"));
});

/* Use ? for VALUES that come from outside (user / API / frontend)
We use ? placeholders when:
Value comes from req.body
Value comes from req.query
Value comes from req.params
Value may change dynamically
Value may come from user input */

/* 18 is a fixed
Not coming from user
*/

router.get("/students/and", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE age > 18 AND department = ?",["Computer Science"]));
});

router.get("/students/or", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE age < 18 OR department = ?",["Mathematics"]));
});

/* DISTINCT */
router.get("/students/distinct-dept", async (req, res) => {
  res.json(await queryDatabase("SELECT DISTINCT department FROM students"));
});

/* ORDER BY */
router.get("/students/order-desc", async (req, res) => {
  res.json(await queryDatabase("SELECT name, age FROM students ORDER BY age DESC"));
});

/* LIMIT & OFFSET */
router.get("/students/limit", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students LIMIT 5"));
});

router.get("/students/limitoffset", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students LIMIT 5 OFFSET 10"));
});

/* NOT */
router.get("/students/not", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students NOT age > 20"));
});

/* BETWEEN */
router.get("/students/between", async (req, res) => {
  res.json(
    await queryDatabase("SELECT * FROM students WHERE age BETWEEN 18 AND 25"));
});

/* IN */
router.get("/students/in", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE department IN ('Mathematics','Physics','Chemistry')"));
});

/* LIKE */
router.get("/students/like-start", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE name LIKE 'J%'"));
});

/* NULL */
router.get("/students/null", async (req, res) => {
  res.json(await queryDatabase("SELECT * FROM students WHERE department IS NULL"));
});

/* AGGREGATES */
router.get("/students/count", async (req, res) => {
  res.json(await queryDatabase("SELECT COUNT(*) AS total FROM students"));
});

router.get("/students/max-age", async (req, res) => {
  res.json(await queryDatabase("SELECT MAX(age) AS max_age FROM students"));
});

/* GROUP BY + HAVING */
router.get("/students/group", async (req, res) => {
  res.json(await queryDatabase("SELECT department, COUNT(*) AS total FROM students GROUP BY department"));
});

router.get("/students/having", async (req, res) => {
  res.json(await queryDatabase("SELECT department, COUNT(*) AS total FROM students GROUP BY department HAVING total > 2"));
});

/* JOINs */
router.get("/students/inner-join", async (req, res) => {
  res.json(await queryDatabase(`SELECT s.name, e.course_name FROM students s INNER JOIN enrollments e ON s.id = e.student_id`));
});

router.get("/students/left-join", async (req, res) => {
  res.json(await queryDatabase(`SELECT s.name, e.course_id FROM students s LEFT JOIN enrollments e ON s.id = e.student_id`));
});

router.get("/students/right-join", async (req, res) => {
  res.json(await queryDatabase(`SELECT s.name, e.course_id FROM students s RIGHT JOIN enrollments e ON s.id = e.student_id`));
});

module.exports = router;

//SQL does not care whether JavaScript used ' ', " " or ` `.

/* Use backticks in Node.js for SQL queries
Especially when:
Query is long
Query uses JOIN,WHERE
Query uses GROUP BY,HAVING,ORDER BY
Query may become dynamic later */


// http://localhost:3000/zzzapi/select/students
// http://localhost:3000/zzzapi/select/students/name-age
