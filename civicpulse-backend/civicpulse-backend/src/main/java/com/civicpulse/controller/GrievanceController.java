package com.civicpulse.controller;

import com.civicpulse.model.Grievance;
import com.civicpulse.service.GrievanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/grievances")
@RequiredArgsConstructor
@CrossOrigin
public class GrievanceController {

    private final GrievanceService grievanceService;

    @PostMapping
    public Grievance create(@RequestBody Grievance grievance) {
        return grievanceService.createGrievance(grievance);
    }

    @GetMapping
    public List<Grievance> getAll() {
        return grievanceService.getAll();
    }

    @PutMapping("/{id}")
    public Grievance updateStatus(@PathVariable Long id,
                                  @RequestParam String status) {
        return grievanceService.updateStatus(id, status);
    }
}