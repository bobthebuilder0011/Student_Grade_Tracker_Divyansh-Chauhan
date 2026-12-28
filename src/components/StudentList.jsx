import { Component } from "react";
import StudentItem from "./StudentItem";

class StudentList extends Component {
  render() {
    const { students, onUpdateGrade, onToggleStatus, onRemove } = this.props;

    if (students.length === 0) {
      return <p className="empty-msg">No students match the current filter.</p>;
    }

    return (
      <ul className="student-list">
        {students.map((student) => (
          <StudentItem
            key={student.id}
            student={student}
            onUpdateGrade={onUpdateGrade}
            onToggleStatus={onToggleStatus}
            onRemove={onRemove}
          />
        ))}
      </ul>
    );
  }
}

export default StudentList;
