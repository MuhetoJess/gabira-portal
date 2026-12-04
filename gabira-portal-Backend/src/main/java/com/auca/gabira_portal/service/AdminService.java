package com.auca.gabira_portal.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.auca.gabira_portal.dto.AdminDashboardDto;
import com.auca.gabira_portal.dto.AdminReportDto;
import com.auca.gabira_portal.dto.AdminSummaryDto;
import com.auca.gabira_portal.dto.AdminUsersDto;
import com.auca.gabira_portal.dto.CharitySummaryDto;
import com.auca.gabira_portal.dto.CreateAdminRequest;
import com.auca.gabira_portal.dto.DonationResponse;
import com.auca.gabira_portal.dto.DonorSummaryDto;
import com.auca.gabira_portal.dto.EntityStatsDto;
import com.auca.gabira_portal.exception.BadRequestException;
import com.auca.gabira_portal.exception.DuplicateResourceException;
import com.auca.gabira_portal.model.Admin;
import com.auca.gabira_portal.model.Charity;
import com.auca.gabira_portal.model.ContactMessage;
import com.auca.gabira_portal.model.Donation;
import com.auca.gabira_portal.model.DonationStatus;
import com.auca.gabira_portal.model.Donor;
import com.auca.gabira_portal.repository.AdminRepository;
import com.auca.gabira_portal.repository.CharityRepository;
import com.auca.gabira_portal.repository.ContactMessageRepository;
import com.auca.gabira_portal.repository.DonationRepository;
import com.auca.gabira_portal.repository.DonorRepository;

@Service
public class AdminService {

    private final DonorRepository donorRepository;
    private final CharityRepository charityRepository;
    private final AdminRepository adminRepository;
    private final DonationRepository donationRepository;
    private final ContactMessageRepository contactMessageRepository;
    private final CharityService charityService;
    private final DonationService donationService;

    public AdminService(DonorRepository donorRepository, CharityRepository charityRepository,
            AdminRepository adminRepository, DonationRepository donationRepository,
            ContactMessageRepository contactMessageRepository, CharityService charityService,
            DonationService donationService) {
        this.donorRepository = donorRepository;
        this.charityRepository = charityRepository;
        this.adminRepository = adminRepository;
        this.donationRepository = donationRepository;
        this.contactMessageRepository = contactMessageRepository;
        this.charityService = charityService;
        this.donationService = donationService;
    }

    @Transactional(readOnly = true)
    public AdminUsersDto getAllUsers() {
        List<DonorSummaryDto> donors = donorRepository.findAll().stream()
                .map(d -> new DonorSummaryDto(d.getId(), d.getName(), d.getEmail(), d.getPhone(), d.getJoinedDate()))
                .toList();

        List<CharitySummaryDto> charities = charityRepository.findAll().stream()
                .map(charityService::toSummaryDto)
                .toList();

        List<AdminSummaryDto> admins = adminRepository.findAll().stream()
                .map(this::toAdminSummaryDto)
                .toList();

        return new AdminUsersDto(donors, charities, admins);
    }

    @Transactional
    public AdminSummaryDto createAdmin(CreateAdminRequest request) {
        if (request == null || isBlank(request.getName()) || isBlank(request.getEmail())
                || isBlank(request.getPassword())) {
            throw new BadRequestException("Name, email, and password are required to create an admin.");
        }
        String email = request.getEmail().trim();
        if (adminRepository.existsByEmailIgnoreCase(email)) {
            throw new DuplicateResourceException("An admin with that email already exists.");
        }

        Admin admin = new Admin();
        admin.setName(request.getName().trim());
        admin.setEmail(email);
        admin.setPassword(request.getPassword());
        admin.setRoleTitle(isBlank(request.getRoleTitle()) ? "Operations Admin" : request.getRoleTitle().trim());
        admin.setJoinedDate(LocalDate.now());

        return toAdminSummaryDto(adminRepository.save(admin));
    }

    @SuppressWarnings("null")
    @Transactional(readOnly = true)
    public AdminDashboardDto getDashboardAnalytics() {
        List<Donation> allDonations = donationRepository.findAll();

        AdminDashboardDto dto = new AdminDashboardDto();
        dto.setTotalDonors(donorRepository.count());
        dto.setTotalCharities(charityRepository.count());
        dto.setTotalAdmins(adminRepository.count());
        dto.setTotalDonations(allDonations.size());
        dto.setCompletedDonationsCount(donationRepository.countByStatus(DonationStatus.COMPLETED));
        dto.setPendingDonationsCount(donationRepository.countByStatus(DonationStatus.PENDING));
        dto.setTotalContactMessages(contactMessageRepository.count());
        dto.setTotalAmountRwf(donationRepository.sumTotalAmount());
        dto.setCompletedAmountRwf(donationRepository.sumAmountByStatus(DonationStatus.COMPLETED));
        dto.setPendingAmountRwf(donationRepository.sumAmountByStatus(DonationStatus.PENDING));

        Map<String, BigDecimal> categoryTotals = new LinkedHashMap<>();
        Map<UUID, EntityStatsDto> charityMap = new LinkedHashMap<>();
        Map<UUID, EntityStatsDto> donorMap = new LinkedHashMap<>();

        for (Donation d : allDonations) {
            String category = d.getCharity().getCategory();
            categoryTotals.merge(category, d.getAmount(), BigDecimal::add);

            charityMap.compute(d.getCharity().getId(), (id, existing) -> {
                if (existing == null) {
                    return new EntityStatsDto(id, d.getCharity().getName(), d.getAmount(), 1);
                }
                existing.setTotalAmount(existing.getTotalAmount().add(d.getAmount()));
                existing.setDonationCount(existing.getDonationCount() + 1);
                return existing;
            });

            donorMap.compute(d.getDonor().getId(), (id, existing) -> {
                if (existing == null) {
                    return new EntityStatsDto(id, d.getDonor().getName(), d.getAmount(), 1);
                }
                existing.setTotalAmount(existing.getTotalAmount().add(d.getAmount()));
                existing.setDonationCount(existing.getDonationCount() + 1);
                return existing;
            });
        }

        dto.setCategoryBreakdown(categoryTotals);
        dto.setTopCharities(charityMap.values().stream()
                .sorted(Comparator.comparing(EntityStatsDto::getTotalAmount).reversed())
                .limit(5)
                .toList());
        dto.setTopDonors(donorMap.values().stream()
                .sorted(Comparator.comparing(EntityStatsDto::getTotalAmount).reversed())
                .limit(5)
                .toList());

        return dto;
    }

    @Transactional(readOnly = true)
    public AdminReportDto generateReport(LocalDate startDate, LocalDate endDate, DonationStatus status,
            String category) {
        List<Donation> filtered = donationRepository.findAllByOrderByDonationDateDesc().stream()
                .filter(d -> startDate == null || !d.getDonationDate().isBefore(startDate))
                .filter(d -> endDate == null || !d.getDonationDate().isAfter(endDate))
                .filter(d -> status == null || d.getStatus() == status)
                .filter(d -> isBlank(category) || d.getCharity().getCategory().equalsIgnoreCase(category.trim()))
                .toList();

        BigDecimal total = BigDecimal.ZERO;
        BigDecimal completed = BigDecimal.ZERO;
        BigDecimal pending = BigDecimal.ZERO;

        for (Donation d : filtered) {
            total = total.add(d.getAmount());
            if (d.getStatus() == DonationStatus.COMPLETED) {
                completed = completed.add(d.getAmount());
            } else {
                pending = pending.add(d.getAmount());
            }
        }

        List<DonationResponse> rows = filtered.stream().map(donationService::toResponse).toList();

        AdminReportDto report = new AdminReportDto();
        report.setGeneratedAt(LocalDateTime.now());
        report.setStartDate(startDate);
        report.setEndDate(endDate);
        report.setStatus(status);
        report.setCategory(isBlank(category) ? "All" : category.trim());
        report.setTotalCount(rows.size());
        report.setTotalAmountRwf(total);
        report.setCompletedAmountRwf(completed);
        report.setPendingAmountRwf(pending);
        report.setDonations(rows);
        return report;
    }

    @Transactional(readOnly = true)
    public String exportCsv(String resource) {
        if (isBlank(resource)) {
            throw new BadRequestException("Export resource type is required.");
        }

        StringBuilder sb = new StringBuilder();
        switch (resource.trim().toLowerCase()) {
            case "donations" -> {
                sb.append("ID,Date,Donor,Charity,Category,Amount (RWF),Status,Frequency,Note\n");
                for (Donation d : donationRepository.findAllByOrderByDonationDateDesc()) {
                    sb.append(csv(d.getId())).append(',')
                            .append(csv(d.getDonationDate())).append(',')
                            .append(csv(d.getDonor().getName())).append(',')
                            .append(csv(d.getCharity().getName())).append(',')
                            .append(csv(d.getCharity().getCategory())).append(',')
                            .append(csv(d.getAmount())).append(',')
                            .append(csv(d.getStatus())).append(',')
                            .append(csv(d.getFrequency())).append(',')
                            .append(csv(d.getNote())).append('\n');
                }
            }
            case "donors" -> {
                sb.append("ID,Name,Email,Phone,Joined Date\n");
                for (Donor d : donorRepository.findAll()) {
                    sb.append(csv(d.getId())).append(',')
                            .append(csv(d.getName())).append(',')
                            .append(csv(d.getEmail())).append(',')
                            .append(csv(d.getPhone())).append(',')
                            .append(csv(d.getJoinedDate())).append('\n');
                }
            }
            case "charities" -> {
                sb.append("ID,Name,Reg Number,Email,Category,Joined Date\n");
                for (Charity c : charityRepository.findAll()) {
                    sb.append(csv(c.getId())).append(',')
                            .append(csv(c.getName())).append(',')
                            .append(csv(c.getRegNumber())).append(',')
                            .append(csv(c.getEmail())).append(',')
                            .append(csv(c.getCategory())).append(',')
                            .append(csv(c.getJoinedDate())).append('\n');
                }
            }
            case "admins" -> {
                sb.append("ID,Name,Email,Role Title,Joined Date\n");
                for (Admin a : adminRepository.findAll()) {
                    sb.append(csv(a.getId())).append(',')
                            .append(csv(a.getName())).append(',')
                            .append(csv(a.getEmail())).append(',')
                            .append(csv(a.getRoleTitle())).append(',')
                            .append(csv(a.getJoinedDate())).append('\n');
                }
            }
            case "messages" -> {
                sb.append("ID,Name,Email,Subject,Message,Created At\n");
                for (ContactMessage m : contactMessageRepository.findAllByOrderByCreatedAtDesc()) {
                    sb.append(csv(m.getId())).append(',')
                            .append(csv(m.getName())).append(',')
                            .append(csv(m.getEmail())).append(',')
                            .append(csv(m.getSubject())).append(',')
                            .append(csv(m.getMessage())).append(',')
                            .append(csv(m.getCreatedAt())).append('\n');
                }
            }
            default -> throw new BadRequestException(
                    "Unsupported export resource: " + resource + ". Use donations, donors, charities, admins, or messages.");
        }
        return sb.toString();
    }

    private AdminSummaryDto toAdminSummaryDto(Admin admin) {
        return new AdminSummaryDto(
                admin.getId(),
                admin.getName(),
                admin.getEmail(),
                admin.getRoleTitle(),
                admin.getJoinedDate());
    }

    private String csv(Object value) {
        if (value == null) {
            return "";
        }
        String text = String.valueOf(value);
        if (text.contains(",") || text.contains("\"") || text.contains("\n") || text.contains("\r")) {
            return "\"" + text.replace("\"", "\"\"") + "\"";
        }
        return text;
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
