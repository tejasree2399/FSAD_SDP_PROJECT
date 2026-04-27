package com.klu.studentanalytics.controller;

import com.klu.studentanalytics.model.Grade;
import com.klu.studentanalytics.repository.GradeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/grades")
@CrossOrigin(origins = "*")
public class GradeController {

    @Autowired
    private GradeRepository gradeRepository;

    @GetMapping
    public List<Grade> getAllGrades() {
        return gradeRepository.findAll();
    }

    @GetMapping("/student/{name}")
    public List<Grade> getStudentGrades(@PathVariable String name) {
        return gradeRepository.findByStudentName(name);
    }

    @PostMapping
    public Grade addGrade(@RequestBody Grade grade) {
        if (grade.getDate() == null) {
            grade.setDate(LocalDate.now());
        }
        return gradeRepository.save(grade);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteGrade(@PathVariable Long id) {
        gradeRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/dashboard-stats")
    public ResponseEntity<?> getDashboardStats() {
        List<Grade> grades = gradeRepository.findAll();
        
        long totalStudents = grades.stream().map(Grade::getStudentName).distinct().count();
        int assessments = grades.size();
        
        double avg = 0;
        if (assessments > 0) {
            double sum = grades.stream().mapToDouble(g -> (g.getScore() / g.getMaxScore()) * 100).sum();
            avg = sum / assessments;
        }

        long needSupport = grades.stream().filter(g -> (g.getScore() / g.getMaxScore()) * 100 < 60).map(Grade::getStudentName).distinct().count();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", totalStudents);
        stats.put("assessments", assessments);
        stats.put("classAverage", Math.round(avg * 10.0) / 10.0);
        stats.put("needSupport", needSupport);
        
        return ResponseEntity.ok(stats);
    }
}
