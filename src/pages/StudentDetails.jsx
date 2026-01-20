import { useParams } from "react-router-dom";
import students from "../data/students";

function StudentDetails() {
  const { id } = useParams();

  const student = students.find(s => s.id === Number(id));

  return (
    <div>
      <h1>Student Details</h1>

      {student ? (
        <>
          <p>Name: {student.name}</p>
          <p>Age: {student.age}</p>
          <p>Course: {student.course}</p>
        </>
      ) : (
        <p>Student not found</p>
      )}
    </div>
  );
}

export default StudentDetails;
