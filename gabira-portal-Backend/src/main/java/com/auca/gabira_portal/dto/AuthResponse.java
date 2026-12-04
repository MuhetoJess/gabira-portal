package com.auca.gabira_portal.dto;

import java.util.UUID;

public class AuthResponse {
    private String role;
    private UUID id;
    private String name;
    private String email;

    public AuthResponse() {
    }

    public AuthResponse(String role, UUID id, String name, String email) {
        this.role = role;
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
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
}
