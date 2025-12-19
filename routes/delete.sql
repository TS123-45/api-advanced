CREATE DATABASE deletedb;
USE deletedb;

CREATE TABLE students (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  age INT
);

CREATE TABLE enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  course_id INT
);

INSERT INTO students VALUES
(1, 'John', 17),
(2, 'Alice', 22),
(3, 'Bob', 28),
(4, 'Charlie', 26),
(5, 'David', 20);

INSERT INTO enrollments (student_id, course_id) VALUES
(2, 101),
(3, 101);