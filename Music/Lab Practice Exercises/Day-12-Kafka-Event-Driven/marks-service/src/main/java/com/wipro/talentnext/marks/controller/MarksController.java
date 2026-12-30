package com.wipro.talentnext.marks.controller;

import com.wipro.talentnext.marks.event.StudentRegistrationEvent;
import com.wipro.talentnext.marks.model.MarksRecord;
import com.wipro.talentnext.marks.service.MarksService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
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

    @GetMapping
    public ResponseEntity<List<MarksRecord>> getAllMarks() {
        return ResponseEntity.ok(marksService.getAllMarksRecords());
    }

    @GetMapping("/events")
    public ResponseEntity<List<StudentRegistrationEvent>> getReceivedEvents() {
        return ResponseEntity.ok(marksService.getReceivedEvents());
    }

    @PutMapping("/{studentId}")
    public ResponseEntity<?> updateScore(@PathVariable Long studentId, @RequestParam Double score) {
        return marksService.updateScore(studentId, score)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("message", "No marks record found for studentId: " + studentId)));
    }
}
