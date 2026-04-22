const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

let students = [
  {
    id: 1,
    name: 'Juan Dela Cruz',
    course: 'BSIT',
    yearLevel: 1,
    status: 'Regular',
    gwa: 1.75,
  },
  {
    id: 2,
    name: 'Maria Santos',
    course: 'BSCS',
    yearLevel: 2,
    status: 'Regular',
    gwa: 1.5,
  },
  {
    id: 3,
    name: 'Pedro Reyes',
    course: 'BSIS',
    yearLevel: 3,
    status: 'Irregular',
    gwa: 2.0,
  },
  {
    id: 4,
    name: 'Ana Lopez',
    course: 'BSIT',
    yearLevel: 4,
    status: 'Regular',
    gwa: 1.25,
  },
  {
    id: 5,
    name: 'Carla Mendoza',
    course: 'BSCS',
    yearLevel: 1,
    status: 'Regular',
    gwa: 1.8,
  },
  {
    id: 6,
    name: 'Mark Castro',
    course: 'BSIT',
    yearLevel: 2,
    status: 'Irregular',
    gwa: 2.25,
  },
  {
    id: 7,
    name: 'Liza Ramos',
    course: 'BSIS',
    yearLevel: 3,
    status: 'Regular',
    gwa: 1.6,
  },
  {
    id: 8,
    name: 'Paul Garcia',
    course: 'BSCS',
    yearLevel: 4,
    status: 'Regular',
    gwa: 1.4,
  },
];

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 1. GET all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// 2. GET student by ID
app.get('/students/:id', (req, res) => {
  const student = students.find((s) => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  res.status(200).json(student);
});

// 3. POST add student
app.post('/students', (req, res) => {
  const { name, course, yearLevel, status, gwa } = req.body;

  if (!name || !course || !yearLevel || !status || gwa === undefined) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const newStudent = {
    id: students.length ? students[students.length - 1].id + 1 : 1,
    name,
    course,
    yearLevel,
    status,
    gwa,
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// 4. PUT update student
app.put('/students/:id', (req, res) => {
  const student = students.find((s) => s.id == req.params.id);

  if (!student) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const { name, course, yearLevel, status, gwa } = req.body;

  if (!name || !course || !yearLevel || !status || gwa === undefined) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  student.name = name;
  student.course = course;
  student.yearLevel = yearLevel;
  student.status = status;
  student.gwa = gwa;

  res.status(200).json(student);
});

// 5. DELETE student
app.delete('/students/:id', (req, res) => {
  const index = students.findIndex((s) => s.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Student not found' });
  }

  const deletedStudent = students.splice(index, 1);

  res.status(200).json({
    message: 'Student deleted successfully',
    deletedStudent,
  });
});

// 6. GET students by course
app.get('/students/course/:course', (req, res) => {
  const course = req.params.course.toLowerCase();

  const filtered = students.filter(
    (student) => student.course.toLowerCase() === course
  );

  if (filtered.length === 0) {
    return res
      .status(404)
      .json({ message: 'No students found for this course' });
  }

  res.status(200).json(filtered);
});

// 7. GET students by status
app.get('/students/status/:status', (req, res) => {
  const status = req.params.status.toLowerCase();

  const filtered = students.filter(
    (student) => student.status.toLowerCase() === status
  );

  if (filtered.length === 0) {
    return res
      .status(404)
      .json({ message: 'No students found with this status' });
  }

  res.status(200).json(filtered);
});

// 8. GET search by name
app.get('/search', (req, res) => {
  const name = req.query.name;

  if (!name) {
    return res.status(400).json({ message: 'Please provide a name query' });
  }

  const results = students.filter((student) =>
    student.name.toLowerCase().includes(name.toLowerCase())
  );

  res.status(200).json(results);
});

// 9. GET top students
app.get('/top-students', (req, res) => {
  const sorted = [...students].sort((a, b) => a.gwa - b.gwa).slice(0, 3);
  res.status(200).json(sorted);
});

// 10. GET stats
app.get('/stats', (req, res) => {
  const totalStudents = students.length;
  const regularStudents = students.filter(
    (student) => student.status === 'Regular'
  ).length;
  const irregularStudents = students.filter(
    (student) => student.status === 'Irregular'
  ).length;

  res.status(200).json({
    totalStudents,
    regularStudents,
    irregularStudents,
  });
});

// 11. GET random student
app.get('/random', (req, res) => {
  const randomIndex = Math.floor(Math.random() * students.length);
  res.status(200).json(students[randomIndex]);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
