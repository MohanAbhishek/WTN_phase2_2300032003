package com.wipro.talentnext.jpa.repository;

import com.wipro.talentnext.jpa.entity.Student;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    // Exercise 1: Retrieve students belonging to a particular department (with pagination/sorting)
    Page<Student> findByDepartment_DepartmentNameIgnoreCase(String departmentName, Pageable pageable);

    // Exercise 3: Custom JPQL Queries
    @Query("SELECT s FROM Student s WHERE s.marks >= :minMarks ORDER BY s.marks DESC")
    List<Student> findTopPerformers(@Param("minMarks") Double minMarks);

    @Query("SELECT s FROM Student s WHERE LOWER(s.studentName) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<Student> searchByNameKeyword(@Param("keyword") String keyword);

    @Query("SELECT s FROM Student s JOIN s.courses c WHERE LOWER(c.courseName) = LOWER(:courseName)")
    List<Student> findStudentsByCourseName(@Param("courseName") String courseName);

    @Query("SELECT s.department.departmentName, AVG(s.marks) FROM Student s GROUP BY s.department.departmentName")
    List<Object[]> findAverageMarksByDepartment();
}
