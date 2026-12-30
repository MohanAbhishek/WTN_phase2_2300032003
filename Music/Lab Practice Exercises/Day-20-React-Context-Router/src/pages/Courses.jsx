import React from 'react';

const COURSES = [
  { code: 'CS301', name: 'Spring Boot & REST APIs', department: 'CSE', credits: 4, instructor: 'Dr. Ramesh Kumar' },
  { code: 'CS302', name: 'React JS & Modern Frontend', department: 'CSE', credits: 4, instructor: 'Prof. Anitha Devi' },
  { code: 'CS305', name: 'Microservices with Spring Cloud', department: 'IT', credits: 4, instructor: 'Dr. Suresh Babu' },
  { code: 'EC204', name: 'Digital Signal Processing', department: 'ECE', credits: 3, instructor: 'Prof. Kavitha Rao' },
  { code: 'CS310', name: 'Apache Kafka & Event-Driven Systems', department: 'AI & DS', credits: 3, instructor: 'Dr. Vivek Menon' }
];

function Courses() {
  return (
    <section className="panel">
      <span className="tag">Course Catalog</span>
      <h1>Available Courses</h1>
      <p className="muted">Publicly accessible route displaying academic courses offered this semester.</p>

      <div className="cards-grid">
        {COURSES.map((course) => (
          <article key={course.code} className="course-card">
            <div className="course-top">
              <span className="course-code">{course.code}</span>
              <span className="dept-badge">{course.department}</span>
            </div>
            <h3>{course.name}</h3>
            <p className="muted">Instructor: {course.instructor}</p>
            <div className="course-footer">
              <span>Credits: <strong>{course.credits}</strong></span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
