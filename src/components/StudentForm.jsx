import { Component } from "react";

class StudentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: "",
      grade: "",
      error: "",
    };
  }

  handleNameChange = (e) => {
    this.setState({ name: e.target.value, error: "" });
  };

  handleGradeChange = (e) => {
    this.setState({ grade: e.target.value, error: "" });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = this.state.name.trim();
    const numericGrade = Number(this.state.grade);

    if (!trimmedName) {
      this.setState({ error: "Student name is required." });
      return;
    }
    if (this.state.grade === "" || Number.isNaN(numericGrade) || numericGrade < 0 || numericGrade > 100) {
      this.setState({ error: "Grade must be a number between 0 and 100." });
      return;
    }

    this.props.onAddStudent({
      id: Date.now(),
      name: trimmedName,
      grade: numericGrade,
      passed: numericGrade >= 40,
    });

    this.setState({ name: "", grade: "", error: "" });
  };

  render() {
    return (
      <form className="student-form" onSubmit={this.handleSubmit}>
        <h2>Add New Student</h2>
        {this.state.error && <div className="error-box">{this.state.error}</div>}
        <div className="form-row">
          <input
            type="text"
            placeholder="Student Name"
            value={this.state.name}
            onChange={this.handleNameChange}
          />
          <input
            type="number"
            min="0"
            max="100"
            placeholder="Grade (0-100)"
            value={this.state.grade}
            onChange={this.handleGradeChange}
          />
          <button type="submit" className="btn btn-primary">
            Add Student
          </button>
        </div>
      </form>
    );
  }
}

export default StudentForm;
