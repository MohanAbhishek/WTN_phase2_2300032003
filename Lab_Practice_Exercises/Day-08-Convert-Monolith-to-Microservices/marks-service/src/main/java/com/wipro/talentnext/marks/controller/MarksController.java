package com.wipro.talentnext.marks.controller;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.service.MarksService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<Marks> recordMarks(@RequestBody Marks marks) {
        return ResponseEntity.status(HttpStatus.CREATED).body(marksService.recordMarks(marks));
    }

    @GetMapping
    public ResponseEntity<List<Marks>> getAllMarks() {
        return ResponseEntity.ok(marksService.getAllMarks());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getMarksById(@PathVariable Long id) {
        return marksService.getMarksById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "Marks record not found with ID: " + id)));
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<Marks>> getMarksByStudentId(@PathVariable Long studentId) {
        return ResponseEntity.ok(marksService.getMarksByStudentId(studentId));
    }

    @GetMapping("/course/{courseId}")
    public ResponseEntity<List<Marks>> getMarksByCourseId(@PathVariable Long courseId) {
        return ResponseEntity.ok(marksService.getMarksByCourseId(courseId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<?> updateMarks(@PathVariable Long id, @RequestBody Marks marks) {
        return marksService.updateMarks(id, marks)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "Marks record not found with ID: " + id)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteMarks(@PathVariable Long id) {
        if (marksService.deleteMarks(id)) {
            return ResponseEntity.ok(Map.of("message", "Marks record deleted successfully with ID: " + id));
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND)
                .body(Map.of("message", "Marks record not found with ID: " + id));
    }
}
