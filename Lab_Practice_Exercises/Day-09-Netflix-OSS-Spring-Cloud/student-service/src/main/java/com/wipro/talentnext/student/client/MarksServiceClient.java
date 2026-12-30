package com.wipro.talentnext.student.client;

import com.wipro.talentnext.student.dto.MarksDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.util.List;

@FeignClient(name = "marks-service")
public interface MarksServiceClient {

    @GetMapping("/marks/student/{studentId}")
    List<MarksDTO> getMarksByStudentId(@PathVariable("studentId") Long studentId);
}
