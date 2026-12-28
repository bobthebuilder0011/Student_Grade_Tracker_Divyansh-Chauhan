import { Component } from "react";

class StudentItem extends Component {
  constructor(props) {
    super(props);
    this.state = {
      isEditing: false,
      draftGrade: String(props.student.grade),
      error: "",
    };
  }

  componentWillUnmount() {
    console.log(`[Lifecycle] StudentItem unmounted: ${this.props.student.name}`);
  }

  saveGrade = () => {
    const val = Number(this.state.draftGrade);
    if (this.state.draftGrade === "" || Number.isNaN(val) || val < 0 || val > 100) {
      this.setState({ error: "Enter 0-100" });
      return;
    }
    this.props.onUpdateGrade(this.props.student.id, val);
    this.setState({ isEditing: false, error: "" });
  };

  render() {
    const { student, onToggleStatus, onRemove } = this.props;
    const statusClass = student.passed ? "passed" : "failed";

    return (
      <li className={`student-item ${statusClass}`}>
        <div className="student-info">
          <strong>{student.name}</strong>
          <span className={`status-badge ${statusClass}`}>
            {student.passed ? "Passed" : "Failed"}
          </span>
        </div>

        <div className="student-controls">
          {this.state.isEditing ? (
            <>
              <input
                type="number"
                min="0"
                max="100"
                className="grade-input"
                value={this.state.draftGrade}
                onChange={(e) => this.setState({ draftGrade: e.target.value, error: "" })}
              />
              {this.state.error && <small className="inline-err">{this.state.error}</small>}
              <button type="button" onClick={this.saveGrade} className="btn btn-primary">
                Save
              </button>
            </>
          ) : (
            <>
              <span className="grade-pill">Grade: {student.grade}</span>
              <button
                type="button"
                onClick={() =>
                  this.setState({ isEditing: true, draftGrade: String(student.grade), error: "" })
                }
                className="btn btn-secondary"
              >
                Edit Grade
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => onToggleStatus(student.id)}
            className="btn btn-secondary"
          >
            Mark {student.passed ? "Failed" : "Passed"}
          </button>

          <button
            type="button"
            onClick={() => onRemove(student.id)}
            className="btn btn-danger"
          >
            Remove
          </button>
        </div>
      </li>
    );
  }
}

export default StudentItem;
