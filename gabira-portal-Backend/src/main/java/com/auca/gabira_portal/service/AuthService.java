package com.auca.gabira_portal.service;

import java.time.LocalDate;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.auca.gabira_portal.dto.AuthLoginRequest;
import com.auca.gabira_portal.dto.AuthRegisterRequest;
import com.auca.gabira_portal.dto.AuthResponse;
import com.auca.gabira_portal.exception.BadRequestException;
import com.auca.gabira_portal.exception.DuplicateResourceException;
import com.auca.gabira_portal.exception.InvalidCredentialsException;
import com.auca.gabira_portal.model.Admin;
import com.auca.gabira_portal.model.Charity;
import com.auca.gabira_portal.model.Donor;
import com.auca.gabira_portal.repository.AdminRepository;
import com.auca.gabira_portal.repository.CharityRepository;
import com.auca.gabira_portal.repository.DonorRepository;

@Service
public class AuthService {

    private final DonorRepository donorRepository;
    private final CharityRepository charityRepository;
    private final AdminRepository adminRepository;

    public AuthService(DonorRepository donorRepository, CharityRepository charityRepository,
            AdminRepository adminRepository) {
        this.donorRepository = donorRepository;
        this.charityRepository = charityRepository;
        this.adminRepository = adminRepository;
    }

    @Transactional(readOnly = true)
    public AuthResponse login(AuthLoginRequest request) {
        if (request == null || isBlank(request.getRole()) || isBlank(request.getEmail())
                || isBlank(request.getPassword())) {
            throw new BadRequestException("Role, email, and password are required.");
        }

        String role = request.getRole().trim().toLowerCase();
        String email = request.getEmail().trim();
        String password = request.getPassword();

        return switch (role) {
            case "donor" -> {
                Donor donor = donorRepository.findByEmailIgnoreCase(email)
                        .filter(d -> d.getPassword().equals(password))
                        .orElseThrow(() -> new InvalidCredentialsException(
                                "Incorrect email or password. Please try again."));
                yield new AuthResponse("donor", donor.getId(), donor.getName(), donor.getEmail());
            }
            case "charity" -> {
                Charity charity = charityRepository.findByEmailIgnoreCase(email)
                        .filter(c -> c.getPassword().equals(password))
                        .orElseThrow(() -> new InvalidCredentialsException(
                                "Incorrect email or password. Please try again."));
                yield new AuthResponse("charity", charity.getId(), charity.getName(), charity.getEmail());
            }
            case "admin" -> {
                Admin admin = adminRepository.findByEmailIgnoreCase(email)
                        .filter(a -> a.getPassword().equals(password))
                        .orElseThrow(() -> new InvalidCredentialsException(
                                "Incorrect admin email or password. Please try again."));
                yield new AuthResponse("admin", admin.getId(), admin.getName(), admin.getEmail());
            }
            default -> throw new BadRequestException("Unsupported role: " + request.getRole());
        };
    }

    @Transactional
    public AuthResponse register(AuthRegisterRequest request) {
        if (request == null || isBlank(request.getRole()) || isBlank(request.getName())
                || isBlank(request.getEmail()) || isBlank(request.getPassword())) {
            throw new BadRequestException("Role, name, email, and password are required.");
        }

        String role = request.getRole().trim().toLowerCase();
        String email = request.getEmail().trim();

        if ("donor".equals(role)) {
            if (isBlank(request.getPhone())) {
                throw new BadRequestException("Phone number is required for donor registration.");
            }
            if (donorRepository.existsByEmailIgnoreCase(email)) {
                throw new DuplicateResourceException("An account with that email already exists.");
            }

            Donor donor = new Donor();
            donor.setName(request.getName().trim());
            donor.setEmail(email);
            donor.setPassword(request.getPassword());
            donor.setPhone(request.getPhone().trim());
            donor.setJoinedDate(LocalDate.now());

            Donor saved = donorRepository.save(donor);
            return new AuthResponse("donor", saved.getId(), saved.getName(), saved.getEmail());
        }

        if ("charity".equals(role)) {
            if (isBlank(request.getRegNumber()) || isBlank(request.getCategory())) {
                throw new BadRequestException("Registration number and category are required for charity registration.");
            }
            if (charityRepository.existsByEmailIgnoreCase(email)) {
                throw new DuplicateResourceException("An account with that email already exists.");
            }
            if (charityRepository.existsByRegNumberIgnoreCase(request.getRegNumber().trim())) {
                throw new DuplicateResourceException("A charity with that registration number already exists.");
            }

            Charity charity = new Charity();
            charity.setName(request.getName().trim());
            charity.setEmail(email);
            charity.setPassword(request.getPassword());
            charity.setRegNumber(request.getRegNumber().trim());
            charity.setCategory(request.getCategory().trim());
            charity.setJoinedDate(LocalDate.now());

            Charity saved = charityRepository.save(charity);
            return new AuthResponse("charity", saved.getId(), saved.getName(), saved.getEmail());
        }

        throw new BadRequestException("Public registration is only supported for donor or charity roles.");
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }
}
