async function loadStudents() {
  const studentList = document.getElementById('studentList');
  studentList.innerHTML = '<p>Loading students...</p>';

  try {
    const response = await fetch('/students');

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const students = await response.json();
    studentList.innerHTML = '';

    if (!students.length) {
      studentList.innerHTML = '<p>No students found.</p>';
      return;
    }

    students.forEach((student) => {
      const card = document.createElement('div');
      card.className = 'student-card';
      card.innerHTML = `
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Year Level:</strong> ${student.yearLevel}</p>
        <p><strong>Status:</strong> ${student.status}</p>
        <p><strong>GWA:</strong> ${student.gwa}</p>
        <div class="card-actions">
          <button onclick="editStudent(${student.id}, '${escapeQuotes(
        student.name
      )}', '${escapeQuotes(student.course)}', ${
        student.yearLevel
      }, '${escapeQuotes(student.status)}', ${student.gwa})">Edit</button>
          <button onclick="deleteStudent(${student.id})">Delete</button>
        </div>
      `;
      studentList.appendChild(card);
    });
  } catch (error) {
    studentList.innerHTML = `<p>Failed to load students: ${error.message}</p>`;
    console.error(error);
  }
}

function escapeQuotes(value) {
  return String(value).replace(/'/g, "\\'");
}

document.getElementById('studentForm').addEventListener('submit', async (e) => {
  e.preventDefault();

  const studentId = document.getElementById('studentId').value;

  const studentData = {
    name: document.getElementById('name').value,
    course: document.getElementById('course').value,
    yearLevel: Number(document.getElementById('yearLevel').value),
    status: document.getElementById('status').value,
    gwa: Number(document.getElementById('gwa').value),
  };

  try {
    let response;

    if (studentId) {
      response = await fetch(`/students/${studentId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      alert('Student updated successfully!');
    } else {
      response = await fetch('/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      alert('Student added successfully!');
    }

    resetForm();
    loadStudents();
  } catch (error) {
    alert('Operation failed.');
    console.error(error);
  }
});

function editStudent(id, name, course, yearLevel, status, gwa) {
  document.getElementById('studentId').value = id;
  document.getElementById('name').value = name;
  document.getElementById('course').value = course;
  document.getElementById('yearLevel').value = yearLevel;
  document.getElementById('status').value = status;
  document.getElementById('gwa').value = gwa;

  document.getElementById('formTitle').textContent = 'Update Student';
  document.getElementById('submitBtn').textContent = 'Update Student';
  document.getElementById('cancelEditBtn').style.display = 'inline-block';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function cancelEdit() {
  resetForm();
}

function resetForm() {
  document.getElementById('studentForm').reset();
  document.getElementById('studentId').value = '';
  document.getElementById('formTitle').textContent = 'Add Student';
  document.getElementById('submitBtn').textContent = 'Add Student';
  document.getElementById('cancelEditBtn').style.display = 'none';
}

async function deleteStudent(id) {
  const confirmed = confirm('Are you sure you want to delete this student?');
  if (!confirmed) return;

  try {
    const response = await fetch(`/students/${id}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    alert('Student deleted successfully!');
    loadStudents();
  } catch (error) {
    alert('Failed to delete student.');
    console.error(error);
  }
}

async function searchStudent() {
  const name = document.getElementById('searchInput').value.trim();
  const studentList = document.getElementById('studentList');

  try {
    const response = await fetch(`/search?name=${encodeURIComponent(name)}`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const students = await response.json();
    studentList.innerHTML = '';

    if (!students.length) {
      studentList.innerHTML = '<p>No student found.</p>';
      return;
    }

    students.forEach((student) => {
      const card = document.createElement('div');
      card.className = 'student-card';
      card.innerHTML = `
        <p><strong>ID:</strong> ${student.id}</p>
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Course:</strong> ${student.course}</p>
        <p><strong>Year Level:</strong> ${student.yearLevel}</p>
        <p><strong>Status:</strong> ${student.status}</p>
        <p><strong>GWA:</strong> ${student.gwa}</p>
        <div class="card-actions">
          <button onclick="editStudent(${student.id}, '${escapeQuotes(
        student.name
      )}', '${escapeQuotes(student.course)}', ${
        student.yearLevel
      }, '${escapeQuotes(student.status)}', ${student.gwa})">Edit</button>
          <button onclick="deleteStudent(${student.id})">Delete</button>
        </div>
      `;
      studentList.appendChild(card);
    });
  } catch (error) {
    studentList.innerHTML = `<p>Search failed: ${error.message}</p>`;
    console.error(error);
  }
}

window.onload = loadStudents;
