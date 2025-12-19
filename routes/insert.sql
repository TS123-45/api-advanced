
CREATE DATABASE insertdb;
USE insertdb;

CREATE TABLE students (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  age INT DEFAULT 18,
  department VARCHAR(50)
);

-- alumni table
CREATE TABLE alumni (
  id INT,
  name VARCHAR(50),
  graduation_year INT
);

INSERT INTO students VALUES (1, 'John Doe', 20, 'Computer Science');
INSERT INTO alumni VALUES (1, 'John Doe', 2024);