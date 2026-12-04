package com.auca.gabira_portal.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.auca.gabira_portal.dto.CharitySummaryDto;
import com.auca.gabira_portal.dto.PlatformStatsDto;
import com.auca.gabira_portal.service.CharityService;

@RestController
@RequestMapping("/api")
public class CharityController {

    private final CharityService charityService;

    public CharityController(CharityService charityService) {
        this.charityService = charityService;
    }

    @GetMapping("/charities")
    public ResponseEntity<List<CharitySummaryDto>> getAllCharities() {
        return ResponseEntity.ok(charityService.getAllCharities());
    }

    @GetMapping("/charities/{id}")
    public ResponseEntity<CharitySummaryDto> getCharityById(@PathVariable UUID id) {
        return ResponseEntity.ok(charityService.getCharityById(id));
    }

    @GetMapping("/stats")
    public ResponseEntity<PlatformStatsDto> getPlatformStats() {
        return ResponseEntity.ok(charityService.getPlatformStats());
    }
}
