package com.auca.gabira_portal.dto;

import java.math.BigDecimal;
import java.util.UUID;

import com.auca.gabira_portal.model.DonationFrequency;

public class DonationUpdateRequest {
    private UUID charityId;
    private BigDecimal amount;
    private DonationFrequency frequency;
    private String note;

    public DonationUpdateRequest() {
    }

    public UUID getCharityId() {
        return charityId;
    }

    public void setCharityId(UUID charityId) {
        this.charityId = charityId;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public DonationFrequency getFrequency() {
        return frequency;
    }

    public void setFrequency(DonationFrequency frequency) {
        this.frequency = frequency;
    }

    public String getNote() {
        return note;
    }

    public void setNote(String note) {
        this.note = note;
    }
}
