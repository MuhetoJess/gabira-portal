package com.auca.gabira_portal.dto;

import java.math.BigDecimal;
import java.util.UUID;

public class EntityStatsDto {
    private UUID id;
    private String name;
    private BigDecimal totalAmount;
    private long donationCount;

    public EntityStatsDto() {
    }

    public EntityStatsDto(UUID id, String name, BigDecimal totalAmount, long donationCount) {
        this.id = id;
        this.name = name;
        this.totalAmount = totalAmount;
        this.donationCount = donationCount;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public long getDonationCount() {
        return donationCount;
    }

    public void setDonationCount(long donationCount) {
        this.donationCount = donationCount;
    }
}
