CREATE DATABASE studentdb;
USE studentdb;

CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  age INT,
  department VARCHAR(50)
);

INSERT INTO students (name, age, department) VALUES
('John', 22, 'Computer Science'),
('Alice', 19, 'Mathematics'),
('Jason', 25, 'Physics'),
('Bob', 17, NULL),
('Johnson', 21, 'Chemistry'),
('Jenny', 23, 'Computer Science'),
('David', 20, 'Mathematics'),
('Daniel', 24, 'Physics'),
('Sam', 18, NULL),
('Tom', 26, 'Computer Science'),
('Jack', 27, 'Mathematics'),
('Sara', 19, 'Computer Science');

CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50),
  salary INT
);

INSERT INTO employees (name, salary) VALUES
('Emp1', 30000),
('Emp2', 40000),
('Emp3', 50000);

CREATE TABLE enrollments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  course_name VARCHAR(50),
  course_id INT
);

INSERT INTO enrollments (student_id, course_name, course_id) VALUES
(1, 'DBMS', 101),
(2, 'Maths-I', 102),
(3, 'Physics-I', 103),
(1, 'OS', 104);