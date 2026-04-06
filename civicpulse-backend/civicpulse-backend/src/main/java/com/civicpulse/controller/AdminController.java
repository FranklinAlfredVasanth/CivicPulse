package com.civicpulse.controller;

import com.civicpulse.model.Officer;
import com.civicpulse.repository.OfficerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@CrossOrigin
public class AdminController {

    private final OfficerRepository officerRepository;

    @PostMapping("/officers")
    public Officer addOfficer(@RequestBody Officer officer) {
        return officerRepository.save(officer);
    }

    @GetMapping("/officers")
    public List<Officer> getOfficers() {
        return officerRepository.findAll();
    }
}