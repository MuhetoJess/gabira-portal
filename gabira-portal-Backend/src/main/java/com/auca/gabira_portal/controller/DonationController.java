package com.auca.gabira_portal.controller;

import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.auca.gabira_portal.dto.DonationRequest;
import com.auca.gabira_portal.dto.DonationResponse;
import com.auca.gabira_portal.dto.DonationUpdateRequest;
import com.auca.gabira_portal.exception.BadRequestException;
import com.auca.gabira_portal.model.DonationStatus;
import com.auca.gabira_portal.service.DonationService;

@RestController
@RequestMapping("/api/donations")
public class DonationController {

    private final DonationService donationService;

    public DonationController(DonationService donationService) {
        this.donationService = donationService;
    }

    @GetMapping
    public ResponseEntity<List<DonationResponse>> getAllDonations() {
        return ResponseEntity.ok(donationService.getAllDonations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DonationResponse> getDonationById(@PathVariable UUID id) {
        return ResponseEntity.ok(donationService.getDonationById(id));
    }

    @GetMapping("/donor/{donorId}")
    public ResponseEntity<List<DonationResponse>> getDonationsByDonor(@PathVariable UUID donorId) {
        return ResponseEntity.ok(donationService.getDonationsByDonor(donorId));
    }

    @GetMapping("/charity/{charityId}")
    public ResponseEntity<List<DonationResponse>> getDonationsByCharity(@PathVariable UUID charityId) {
        return ResponseEntity.ok(donationService.getDonationsByCharity(charityId));
    }

    @PostMapping
    public ResponseEntity<DonationResponse> createDonation(@RequestBody DonationRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(donationService.createDonation(request));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DonationResponse> updateDonation(
            @PathVariable UUID id,
            @RequestBody DonationUpdateRequest request) {
        return ResponseEntity.ok(donationService.updateDonation(id, request));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<DonationResponse> updateDonationStatus(
            @PathVariable UUID id,
            @RequestParam(required = false) DonationStatus status,
            @RequestBody(required = false) Map<String, String> body) {
        DonationStatus resolvedStatus = status;
        if (resolvedStatus == null && body != null && body.get("status") != null) {
            try {
                resolvedStatus = DonationStatus.valueOf(body.get("status").trim().toUpperCase());
            } catch (IllegalArgumentException ex) {
                throw new BadRequestException("Invalid status: " + body.get("status"));
            }
        }
        return ResponseEntity.ok(donationService.updateDonationStatus(id, resolvedStatus));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteDonation(@PathVariable UUID id) {
        donationService.deleteDonation(id);
        return ResponseEntity.noContent().build();
    }
}
