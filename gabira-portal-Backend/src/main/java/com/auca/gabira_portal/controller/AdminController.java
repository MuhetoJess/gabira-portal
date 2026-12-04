package com.auca.gabira_portal.controller;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;

import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.auca.gabira_portal.dto.AdminDashboardDto;
import com.auca.gabira_portal.dto.AdminReportDto;
import com.auca.gabira_portal.dto.AdminSummaryDto;
import com.auca.gabira_portal.dto.AdminUsersDto;
import com.auca.gabira_portal.dto.CreateAdminRequest;
import com.auca.gabira_portal.model.DonationStatus;
import com.auca.gabira_portal.service.AdminService;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    private final AdminService adminService;

    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    @GetMapping("/users")
    public ResponseEntity<AdminUsersDto> getAllUsers() {
        return ResponseEntity.ok(adminService.getAllUsers());
    }

    @PostMapping("/admins")
    public ResponseEntity<AdminSummaryDto> createAdmin(@RequestBody CreateAdminRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(adminService.createAdmin(request));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<AdminDashboardDto> getDashboardAnalytics() {
        return ResponseEntity.ok(adminService.getDashboardAnalytics());
    }

    @GetMapping("/reports")
    public ResponseEntity<AdminReportDto> generateReport(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            @RequestParam(required = false) DonationStatus status,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(adminService.generateReport(startDate, endDate, status, category));
    }

    @GetMapping("/export/{resource}")
    public ResponseEntity<byte[]> exportCsv(@PathVariable String resource) {
        String csvContent = adminService.exportCsv(resource);
        String filename = resource.trim().toLowerCase() + ".csv";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(new MediaType("text", "csv", StandardCharsets.UTF_8));
        headers.setContentDisposition(ContentDisposition.attachment().filename(filename).build());

        return ResponseEntity.ok()
                .headers(headers)
                .body(csvContent.getBytes(StandardCharsets.UTF_8));
    }
}
