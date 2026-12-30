package com.wipro.talentnext.student.client;

import com.wipro.talentnext.student.dto.CourseDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "course-service")
public interface CourseServiceClient {

    @GetMapping("/courses/department/{department}")
    List<CourseDTO> getCoursesByDepartment(@PathVariable("department") String department);
}
