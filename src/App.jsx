import { Component } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

const INITIAL_STUDENTS = [
  { id: 1, name: "Divyansh Chauhan", grade: 92, passed: true },
  { id: 2, name: "Aman Verma", grade: 76, passed: true },
  { id: 3, name: "Priya Sharma", grade: 34, passed: false },
  { id: 4, name: "Rohan Patel", grade: 85, passed: true },
];

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      students: [],
      filter: "all",
      sortOrder: "desc",
      lastEvent: "Initializing...",
    };
  }

  componentDidMount() {
    console.log("[Lifecycle] App componentDidMount: Loading initial student data.");
    this.setState({
      students: INITIAL_STUDENTS,
      lastEvent: "Loaded initial students (componentDidMount)",
    });
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.students.length !== this.state.students.length) {
      console.log(
        `[Lifecycle] App componentDidUpdate: Student count changed from ${prevState.students.length} to ${this.state.students.length}`
      );
    }
  }

  componentWillUnmount() {
    console.log("[Lifecycle] App componentWillUnmount: Cleaning up.");
  }

  handleAddStudent = (newStudent) => {
    this.setState((prev) => ({
      students: [newStudent, ...prev.students],
      lastEvent: `Added ${newStudent.name} (Grade: ${newStudent.grade})`,
    }));
  };

  handleUpdateGrade = (id, newGrade) => {
    this.setState((prev) => ({
      students: prev.students.map((s) =>
        s.id === id ? { ...s, grade: newGrade, passed: newGrade >= 40 } : s
      ),
      lastEvent: `Updated grade to ${newGrade}`,
    }));
  };

  handleToggleStatus = (id) => {
    this.setState((prev) => ({
      students: prev.students.map((s) =>
        s.id === id ? { ...s, passed: !s.passed } : s
      ),
      lastEvent: "Toggled pass/fail status",
    }));
  };

  handleRemoveStudent = (id) => {
    this.setState((prev) => ({
      students: prev.students.filter((s) => s.id !== id),
      lastEvent: "Removed student",
    }));
  };

  getVisibleStudents() {
    const { students, filter, sortOrder } = this.state;
    const filtered = students.filter((s) => {
      if (filter === "passed") return s.passed;
      if (filter === "failed") return !s.passed;
      return true;
    });

    return [...filtered].sort((a, b) =>
      sortOrder === "asc" ? a.grade - b.grade : b.grade - a.grade
    );
  }

  render() {
    const visibleStudents = this.getVisibleStudents();
    const passedCount = this.state.students.filter((s) => s.passed).length;

    return (
      <main className="container">
        <header className="header">
          <h1>Student Grade Tracker</h1>
          <p>Built with React Class Components &amp; Lifecycle Methods</p>
        </header>

        <section className="card">
          <StudentForm onAddStudent={this.handleAddStudent} />
        </section>

        <section className="card">
          <div className="toolbar">
            <div className="stats">
              <span>Total: <strong>{this.state.students.length}</strong></span>
              <span>Passed: <strong>{passedCount}</strong></span>
              <span>Failed: <strong>{this.state.students.length - passedCount}</strong></span>
            </div>

            <div className="filters">
              <select
                value={this.state.filter}
                onChange={(e) => this.setState({ filter: e.target.value })}
              >
                <option value="all">All Students</option>
                <option value="passed">Passed Only</option>
                <option value="failed">Failed Only</option>
              </select>

              <select
                value={this.state.sortOrder}
                onChange={(e) => this.setState({ sortOrder: e.target.value })}
              >
                <option value="desc">Grade: High to Low</option>
                <option value="asc">Grade: Low to High</option>
              </select>
            </div>
          </div>

          <p className="lifecycle-note">Lifecycle: {this.state.lastEvent}</p>

          <StudentList
            students={visibleStudents}
            onUpdateGrade={this.handleUpdateGrade}
            onToggleStatus={this.handleToggleStatus}
            onRemove={this.handleRemoveStudent}
          />
        </section>
      </main>
    );
  }
}

export default App;
