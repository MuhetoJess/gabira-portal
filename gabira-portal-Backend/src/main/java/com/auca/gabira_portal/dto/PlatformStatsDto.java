package com.auca.gabira_portal.dto;

import java.math.BigDecimal;

public class PlatformStatsDto {
    private BigDecimal totalAmount;
    private long donorCount;
    private long charityCount;

    public PlatformStatsDto() {
    }

    public PlatformStatsDto(BigDecimal totalAmount, long donorCount, long charityCount) {
        this.totalAmount = totalAmount;
        this.donorCount = donorCount;
        this.charityCount = charityCount;
    }

    public BigDecimal getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(BigDecimal totalAmount) {
        this.totalAmount = totalAmount;
    }

    public long getDonorCount() {
        return donorCount;
    }

    public void setDonorCount(long donorCount) {
        this.donorCount = donorCount;
    }

    public long getCharityCount() {
        return charityCount;
    }

    public void setCharityCount(long charityCount) {
        this.charityCount = charityCount;
    }
}
