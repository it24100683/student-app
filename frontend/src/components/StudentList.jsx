import { deleteStudent } from "../api";

export default function StudentList({ students, fetchStudents }) {
  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  return (
    <div>
      <h2>Student List</h2>

      {students.map((s) => (
        <div key={s._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><b>Name:</b> {s.name}</p>
          <p><b>Email:</b> {s.email}</p>
          <p><b>Course:</b> {s.course}</p>
          <p><b>Age:</b> {s.age}</p>

          <button onClick={() => handleDelete(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}