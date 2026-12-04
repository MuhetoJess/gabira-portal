package com.auca.gabira_portal.dto;

import java.time.LocalDate;
import java.util.UUID;

public class DonorSummaryDto {
    private UUID id;
    private String name;
    private String email;
    private String phone;
    private LocalDate joinedDate;

    public DonorSummaryDto() {
    }

    public DonorSummaryDto(UUID id, String name, String email, String phone, LocalDate joinedDate) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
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

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public LocalDate getJoinedDate() {
        return joinedDate;
    }

    public void setJoinedDate(LocalDate joinedDate) {
        this.joinedDate = joinedDate;
    }
}
