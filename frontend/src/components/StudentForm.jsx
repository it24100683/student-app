import { useState } from "react";
import { addStudent } from "../api";

export default function StudentForm({ fetchStudents }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: "",
    age: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(student);
    fetchStudents();
    setStudent({ name: "", email: "", course: "", age: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>

      <input name="name" placeholder="Name" value={student.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={student.email} onChange={handleChange} />
      <input name="course" placeholder="Course" value={student.course} onChange={handleChange} />
      <input name="age" placeholder="Age" value={student.age} onChange={handleChange} />

      <button type="submit">Add</button>
    </form>
  );
}