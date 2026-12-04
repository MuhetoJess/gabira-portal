package com.auca.gabira_portal.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.auca.gabira_portal.model.DonationStatus;

public class AdminReportDto {
    private LocalDateTime generatedAt;
    private LocalDate startDate;
    private LocalDate endDate;
    private DonationStatus status;
    private String category;
    private long totalCount;
    private BigDecimal totalAmountRwf;
    private BigDecimal completedAmountRwf;
    private BigDecimal pendingAmountRwf;
    private List<DonationResponse> donations;

    public AdminReportDto() {
    }

    public LocalDateTime getGeneratedAt() {
        return generatedAt;
    }

    public void setGeneratedAt(LocalDateTime generatedAt) {
        this.generatedAt = generatedAt;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public DonationStatus getStatus() {
        return status;
    }

    public void setStatus(DonationStatus status) {
        this.status = status;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public long getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(long totalCount) {
        this.totalCount = totalCount;
    }

    public BigDecimal getTotalAmountRwf() {
        return totalAmountRwf;
    }

    public void setTotalAmountRwf(BigDecimal totalAmountRwf) {
        this.totalAmountRwf = totalAmountRwf;
    }

    public BigDecimal getCompletedAmountRwf() {
        return completedAmountRwf;
    }

    public void setCompletedAmountRwf(BigDecimal completedAmountRwf) {
        this.completedAmountRwf = completedAmountRwf;
    }

    public BigDecimal getPendingAmountRwf() {
        return pendingAmountRwf;
    }

    public void setPendingAmountRwf(BigDecimal pendingAmountRwf) {
        this.pendingAmountRwf = pendingAmountRwf;
    }

    public List<DonationResponse> getDonations() {
        return donations;
    }

    public void setDonations(List<DonationResponse> donations) {
        this.donations = donations;
    }
}
