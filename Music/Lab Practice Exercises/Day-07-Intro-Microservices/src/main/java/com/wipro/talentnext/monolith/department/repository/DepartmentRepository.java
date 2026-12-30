package com.wipro.talentnext.monolith.department.repository;

import com.wipro.talentnext.monolith.department.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
}
