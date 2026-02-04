import { useState } from 'react'
import HeaderComponent from '../components/HeaderComponent'
import StudentComponent from '../components/StudentComponent'

const initialStudents = [
  { id: 1, name: 'Maria Santos', course: 'Computer Science', year: 3 },
  { id: 2, name: 'Juan Dela Cruz', course: 'Information Technology', year: 2 },
  { id: 3, name: 'Ana Reyes', course: 'Software Engineering', year: 4 },
]

export default function Home() {
  const [students, setStudents] = useState(initialStudents)

  const handleAddYear = (id) => {
    setStudents((prev) =>
      prev.map((s) => (s.id === id && s.year < 5 ? { ...s, year: s.year + 1 } : s))
    )
  }

  return (
    <div className="app-shell">
      <HeaderComponent
        title="Student Info App"
        subtitle="Manage and view student information"
      />
      <main className="container">
        <h2 className="page-title">Home</h2>
        <p className="page-lead">
          Welcome. Here are sample students. Use the navigation to open the Students page for API data.
        </p>
        {students.map((student) => (
          <div key={student.id} className="student-block">
            <StudentComponent
              name={student.name}
              course={student.course}
              year={student.year}
            />
            <div className="student-block__actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleAddYear(student.id)}
              >
                Advance year
              </button>
            </div>
          </div>
        ))}
      </main>
    </div>
  )
}
