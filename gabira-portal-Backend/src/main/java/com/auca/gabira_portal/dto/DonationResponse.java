package com.auca.gabira_portal.dto;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

import com.auca.gabira_portal.model.DonationFrequency;
import com.auca.gabira_portal.model.DonationStatus;

public class DonationResponse {
    private UUID id;
    private UUID donorId;
    private String donorName;
    private UUID charityId;
    private String charityName;
    private String charityCategory;
    private BigDecimal amount;
    private LocalDate date;
    private DonationStatus status;
    private DonationFrequency frequency;
    private String note;

    public DonationResponse() {
    }

    public DonationResponse(UUID id, UUID donorId, String donorName, UUID charityId, String charityName,
            String charityCategory, BigDecimal amount, LocalDate date, DonationStatus status,
            DonationFrequency frequency, String note) {
        this.id = id;
        this.donorId = donorId;
        this.donorName = donorName;
        this.charityId = charityId;
        this.charityName = charityName;
        this.charityCategory = charityCategory;
        this.amount = amount;
        this.date = date;
        this.status = status;
        this.frequency = frequency;
        this.note = note;
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public UUID getDonorId() {
        return donorId;
    }

    public void setDonorId(UUID donorId) {
        this.donorId = donorId;
    }

    public String getDonorName() {
        return donorName;
    }

    public void setDonorName(String donorName) {
        this.donorName = donorName;
    }

    public UUID getCharityId() {
        return charityId;
    }

    public void setCharityId(UUID charityId) {
        this.charityId = charityId;
    }

    public String getCharityName() {
        return charityName;
    }

    public void setCharityName(String charityName) {
        this.charityName = charityName;
    }

    public String getCharityCategory() {
        return charityCategory;
    }

    public void setCharityCategory(String charityCategory) {
        this.charityCategory = charityCategory;
    }

    public BigDecimal getAmount() {
        return amount;
    }

    public void setAmount(BigDecimal amount) {
        this.amount = amount;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public DonationStatus getStatus() {
        return status;
    }

    public void setStatus(DonationStatus status) {
        this.status = status;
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
