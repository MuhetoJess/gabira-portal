package com.auca.gabira_portal.dto;

import java.time.LocalDate;
import java.util.UUID;

public class AdminSummaryDto {
    private UUID id;
    private String name;
    private String email;
    private String roleTitle;
    private LocalDate joinedDate;

    public AdminSummaryDto() {
    }

    public AdminSummaryDto(UUID id, String name, String email, String roleTitle, LocalDate joinedDate) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.roleTitle = roleTitle;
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

    public String getRoleTitle() {
        return roleTitle;
    }

    public void setRoleTitle(String roleTitle) {
        this.roleTitle = roleTitle;
    }

    public LocalDate getJoinedDate() {
        return joinedDate;
    }

    public void setJoinedDate(LocalDate joinedDate) {
        this.joinedDate = joinedDate;
    }
}
