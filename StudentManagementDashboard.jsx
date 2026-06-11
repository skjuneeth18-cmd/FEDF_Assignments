import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback,
  memo,
} from "react";

// Child Component
const StudentCard = memo(({ student, index, onDelete }) => {
  console.log("Rendering:", student);

  return (
    <li>
      {student}
      <button
        onClick={() => onDelete(index)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </li>
  );
});

export default function App() {
  const [students, setStudents] = useState([
    "John",
    "Alice",
    "David",
  ]);
  const [studentName, setStudentName] = useState("");

  const inputRef = useRef(null);

  // Focus input when component loads
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Update browser tab title
  useEffect(() => {
    document.title = `Students (${students.length})`;
  }, [students]);

  // Add student
  const addStudent = () => {
    const name = studentName.trim();

    if (!name) return;

    setStudents((prev) => [...prev, name]);
    setStudentName("");
    inputRef.current.focus();
  };

  // Memoized delete function
  const deleteStudent = useCallback((index) => {
    setStudents((prev) =>
      prev.filter((_, i) => i !== index)
    );
  }, []);

  // Memoized calculations
  const totalStudents = useMemo(() => {
    return students.length;
  }, [students]);

  const totalCharacters = useMemo(() => {
    return students.reduce(
      (total, student) => total + student.length,
      0
    );
  }, [students]);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "10px",
      }}
    >
      <h1>🎓 Student Management Dashboard</h1>

      <div style={{ marginBottom: "15px" }}>
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter student name"
          value={studentName}
          onChange={(e) => setStudentName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addStudent()}
          style={{
            padding: "8px",
            width: "250px",
            marginRight: "10px",
          }}
        />

        <button onClick={addStudent}>Add Student</button>

        <button
          onClick={() => inputRef.current.focus()}
          style={{ marginLeft: "10px" }}
        >
          Focus Input
        </button>
      </div>

      <h3>Student List</h3>

      {students.length === 0 ? (
        <p>No students available.</p>
      ) : (
        <ul>
          {students.map((student, index) => (
            <StudentCard
              key={index}
              student={student}
              index={index}
              onDelete={deleteStudent}
            />
          ))}
        </ul>
      )}

      <hr />

      <h3>Dashboard Statistics</h3>
      <p>
        <strong>Total Students:</strong> {totalStudents}
      </p>
      <p>
        <strong>Total Characters:</strong> {totalCharacters}
      </p>
    </div>
  );
}