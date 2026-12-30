package com.wipro.talentnext.marks.service;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.repository.MarksRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class MarksService {

    private final MarksRepository marksRepository;

    public MarksService(MarksRepository marksRepository) {
        this.marksRepository = marksRepository;
    }

    public Marks recordMarks(Marks marks) {
        marks.setGrade(calculateGrade(marks.getScore()));
        return marksRepository.save(marks);
    }

    public List<Marks> getAllMarks() {
        return marksRepository.findAll();
    }

    public List<Marks> getMarksByStudentId(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    private String calculateGrade(Double score) {
        if (score == null) return "PENDING";
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        return "F";
    }
}
