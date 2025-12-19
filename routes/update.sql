CREATE DATABASE updatedb;

use updatedb;

CREATE TABLE students (
  id INT PRIMARY KEY,
  name VARCHAR(50),
  age INT,
  department VARCHAR(50)
);

CREATE TABLE employees (
  emp_id INT PRIMARY KEY,
  name VARCHAR(50),
  salary INT
);

CREATE TABLE alumni (
  id INT,
  department VARCHAR(50)
);

INSERT INTO students VALUES
(1, 'John', 20, 'CS'),
(2, 'Jane', 21, 'Biology'),
(3, 'Alex', 18, 'History'),
(4, 'Sara', 22, 'Chemistry'),
(5, 'Mike', 22, 'Economics');

INSERT INTO employees VALUES
(101, 'Robert', 40000),
(102, 'David', 45000);

INSERT INTO alumni VALUES
(2, 'Mathematics'),
(4, 'Physics');