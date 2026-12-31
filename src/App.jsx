import { useState } from "react";
import "./App.css";

import Header from "./components/Header";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    course: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const duplicateEmail = students.some(
      (student) =>
        student.email.toLowerCase() === form.email.trim().toLowerCase() &&
        student.id !== editId
    );

    if (duplicateEmail) {
      alert("This email is already registered!");
      return;
    }

    if (editId !== null) {
      setStudents(
        students.map((student) =>
          student.id === editId
            ? { ...form, id: editId, name: form.name.trim(), email: form.email.trim() }
            : student
        )
      );
      alert("Student updated successfully!");
      setEditId(null);
    } else {
      setStudents([
        ...students,
        {
          ...form,
          name: form.name.trim(),
          email: form.email.trim(),
          id: Date.now()
        }
      ]);
      alert("Student registered successfully!");
    }

    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
      course: ""
    });
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      gender: student.gender,
      course: student.course
    });
    setEditId(student.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== id));
    }
  };

  const cancelEdit = () => {
    setEditId(null);
    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
      course: ""
    });
  };

  return (
    <div className="app">
      <Header />

      <main className="container">
        <StudentForm
          form={form}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          editId={editId}
          cancelEdit={cancelEdit}
        />

        <StudentTable
          students={students}
          search={search}
          setSearch={setSearch}
          handleEdit={handleEdit}
          handleDelete={handleDelete}
        />
      </main>

      <footer>
        <p>© 2026 Student Management System | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;