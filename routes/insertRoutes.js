const express = require("express");
const router = express.Router();
const { queryDatabase } = require("../zzzdb");

router.post("/insert/full", async (req, res) => {
  const { id, name, age, department } = req.body;
  try {
    await queryDatabase("INSERT INTO students VALUES (?, ?, ?, ?)", [id,name,age,department,]);
    res.json({ message: "Student inserted (full row)" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/partial", async (req, res) => {
  const { id, name } = req.body;
  try {
    await queryDatabase("INSERT INTO students (id, name) VALUES (?, ?)", [id,name,]);
    res.json({ message: "Student inserted (partial columns)" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/multiple", async (req, res) => {
  try {
    await queryDatabase(`INSERT INTO students (id, name, age, department) VALUES (3, 'Alice Brown', 22, 'Mathematics'),
      (4, 'Bob Johnson', 19, 'Physics')`);
    res.json({ message: "Multiple students inserted" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/alumni", async (req, res) => {
  try {
    await queryDatabase(`INSERT INTO alumni (id, name, graduation_year) SELECT id, name, 2024 FROM students WHERE age >= 22`);
    res.json({ message: "Alumni inserted from students" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/default", async (req, res) => {
  const { id, name } = req.body;
  try {
    await queryDatabase("INSERT INTO students (id, name, age) VALUES (?, ?, DEFAULT)",[id, name]);
    res.json({ message: "Inserted using DEFAULT age" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/ignore", async (req, res) => {
  const { id, name, age, department } = req.body;
  try {
    await queryDatabase("INSERT IGNORE INTO students (id, name, age, department) VALUES (?, ?, ?, ?)",[id, name, age, department]);
    res.json({ message: "Insert ignore executed" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/insert/duplicate-update", async (req, res) => {
  const { id, name, age } = req.body;
  try {
    await queryDatabase(`INSERT INTO students (id, name, age) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE age = VALUES(age)`,
      [id, name, age]);
    res.json({ message: "Insert or update executed" });
  }
  catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

// curl -X POST http://localhost:3000/zzzapi/insert/insert/full -H "Content-Type: application/json" -d "{\"id\":1,\"name\":\"John Doe\",\"age\":20,\"department\":\"CS\"}"
// curl -X POST http://localhost:3000/zzzapi/insert/insert/partial -H "Content-Type: application/json" -d "{\"id\":2,\"name\":\"Jane Doe\"}"
