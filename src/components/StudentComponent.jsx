import { useState } from 'react'

export default function StudentComponent({ name, course, year }) {
  const [expanded, setExpanded] = useState(false)

  const handleToggle = () => {
    setExpanded((prev) => !prev)
  }

  return (
    <div className="card student-card">
      <div className="student-card__info">
        <div className="student-card__name">{name}</div>
        <p className="student-card__meta">
          {course}
          <span className="pill">Year {year}</span>
        </p>
        {expanded && (
          <p className="student-card__detail">
            Enrolled in {course}, currently in year {year}.
          </p>
        )}
      </div>
      <button
        type="button"
        className={`btn ${expanded ? 'btn-ghost' : 'btn-primary'}`}
        onClick={handleToggle}
      >
        {expanded ? 'Show less' : 'Show more'}
      </button>
    </div>
  )
}
