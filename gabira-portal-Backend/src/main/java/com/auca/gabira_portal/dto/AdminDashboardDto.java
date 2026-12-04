package com.auca.gabira_portal.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public class AdminDashboardDto {
    private long totalDonors;
    private long totalCharities;
    private long totalAdmins;
    private long totalDonations;
    private long completedDonationsCount;
    private long pendingDonationsCount;
    private long totalContactMessages;
    private BigDecimal totalAmountRwf;
    private BigDecimal completedAmountRwf;
    private BigDecimal pendingAmountRwf;
    private Map<String, BigDecimal> categoryBreakdown;
    private List<EntityStatsDto> topCharities;
    private List<EntityStatsDto> topDonors;

    public AdminDashboardDto() {
    }

    public long getTotalDonors() {
        return totalDonors;
    }

    public void setTotalDonors(long totalDonors) {
        this.totalDonors = totalDonors;
    }

    public long getTotalCharities() {
        return totalCharities;
    }

    public void setTotalCharities(long totalCharities) {
        this.totalCharities = totalCharities;
    }

    public long getTotalAdmins() {
        return totalAdmins;
    }

    public void setTotalAdmins(long totalAdmins) {
        this.totalAdmins = totalAdmins;
    }

    public long getTotalDonations() {
        return totalDonations;
    }

    public void setTotalDonations(long totalDonations) {
        this.totalDonations = totalDonations;
    }

    public long getCompletedDonationsCount() {
        return completedDonationsCount;
    }

    public void setCompletedDonationsCount(long completedDonationsCount) {
        this.completedDonationsCount = completedDonationsCount;
    }

    public long getPendingDonationsCount() {
        return pendingDonationsCount;
    }

    public void setPendingDonationsCount(long pendingDonationsCount) {
        this.pendingDonationsCount = pendingDonationsCount;
    }

    public long getTotalContactMessages() {
        return totalContactMessages;
    }

    public void setTotalContactMessages(long totalContactMessages) {
        this.totalContactMessages = totalContactMessages;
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

    public Map<String, BigDecimal> getCategoryBreakdown() {
        return categoryBreakdown;
    }

    public void setCategoryBreakdown(Map<String, BigDecimal> categoryBreakdown) {
        this.categoryBreakdown = categoryBreakdown;
    }

    public List<EntityStatsDto> getTopCharities() {
        return topCharities;
    }

    public void setTopCharities(List<EntityStatsDto> topCharities) {
        this.topCharities = topCharities;
    }

    public List<EntityStatsDto> getTopDonors() {
        return topDonors;
    }

    public void setTopDonors(List<EntityStatsDto> topDonors) {
        this.topDonors = topDonors;
    }
}
