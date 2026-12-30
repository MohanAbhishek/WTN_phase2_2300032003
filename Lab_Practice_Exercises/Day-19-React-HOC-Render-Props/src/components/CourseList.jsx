import React from 'react';
import withLogger from '../hoc/withLogger';

function CourseList({ courses, onAddCourse }) {
  return (
    <div className="inner-card">
      <div className="card-header">
        <h3>CourseList ({courses.length})</h3>
        <button type="button" className="btn btn-secondary" onClick={onAddCourse}>
          + Add Sample Course
        </button>
      </div>
      <ul className="list-items">
        {courses.map((course) => (
          <li key={course.id}>
            <div>
              <strong>{course.title}</strong>
              <span className="subtext"> &bull; {course.id}</span>
            </div>
            <div className="right-meta">
              <span className="badge badge-purple">{course.department}</span>
              <span className="score">{course.credits} Credits</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const CourseListWithLogger = withLogger(CourseList, 'CourseList');
export default CourseListWithLogger;
