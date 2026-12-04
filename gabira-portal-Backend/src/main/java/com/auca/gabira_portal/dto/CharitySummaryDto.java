package com.auca.gabira_portal.dto;

import java.time.LocalDate;
import java.util.UUID;

public class CharitySummaryDto {
    private UUID id;
    private String name;
    private String regNumber;
    private String email;
    private String category;
    private LocalDate joinedDate;

    public CharitySummaryDto() {
    }

    public CharitySummaryDto(UUID id, String name, String regNumber, String email, String category,
            LocalDate joinedDate) {
        this.id = id;
        this.name = name;
        this.regNumber = regNumber;
        this.email = email;
        this.category = category;
        this.joinedDate = joinedDate;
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

    public String getRegNumber() {
        return regNumber;
    }

    public void setRegNumber(String regNumber) {
        this.regNumber = regNumber;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public LocalDate getJoinedDate() {
        return joinedDate;
    }

    public void setJoinedDate(LocalDate joinedDate) {
        this.joinedDate = joinedDate;
    }
}
