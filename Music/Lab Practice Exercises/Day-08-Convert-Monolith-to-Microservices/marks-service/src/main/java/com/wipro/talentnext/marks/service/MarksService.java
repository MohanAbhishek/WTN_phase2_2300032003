package com.wipro.talentnext.marks.service;

import com.wipro.talentnext.marks.entity.Marks;
import com.wipro.talentnext.marks.repository.MarksRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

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

    public Optional<Marks> getMarksById(Long id) {
        return marksRepository.findById(id);
    }

    public List<Marks> getMarksByStudentId(Long studentId) {
        return marksRepository.findByStudentId(studentId);
    }

    public List<Marks> getMarksByCourseId(Long courseId) {
        return marksRepository.findByCourseId(courseId);
    }

    public Optional<Marks> updateMarks(Long id, Marks updated) {
        return marksRepository.findById(id).map(existing -> {
            existing.setStudentId(updated.getStudentId());
            existing.setCourseId(updated.getCourseId());
            existing.setScore(updated.getScore());
            existing.setGrade(calculateGrade(updated.getScore()));
            return marksRepository.save(existing);
        });
    }

    public boolean deleteMarks(Long id) {
        if (!marksRepository.existsById(id)) {
            return false;
        }
        marksRepository.deleteById(id);
        return true;
    }

    private String calculateGrade(Double score) {
        if (score == null) return "N/A";
        if (score >= 90) return "A+";
        if (score >= 80) return "A";
        if (score >= 70) return "B";
        if (score >= 60) return "C";
        return "F";
    }
}
