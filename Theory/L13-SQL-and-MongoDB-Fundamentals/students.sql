DROP TABLE IF EXISTS students;
CREATE TABLE students (
  id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  branch VARCHAR(30) NOT NULL,
  admission_date DATE NOT NULL
);
INSERT INTO students (name, branch, admission_date) VALUES
  ('Harsh Verma', 'CSE', '2024-01-15'),
  ('Riya Sharma', 'CSE', '2023-12-10'),
  ('Aman Gupta', 'ECE', '2024-02-01');
SELECT * FROM students WHERE branch = 'CSE';
UPDATE students SET branch = 'CSE-AI' WHERE name = 'Aman Gupta';
DELETE FROM students WHERE name = 'Riya Sharma';
SELECT * FROM students ORDER BY id;
