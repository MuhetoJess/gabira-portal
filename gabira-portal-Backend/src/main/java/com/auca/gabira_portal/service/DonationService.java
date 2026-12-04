package com.auca.gabira_portal.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.auca.gabira_portal.dto.DonationRequest;
import com.auca.gabira_portal.dto.DonationResponse;
import com.auca.gabira_portal.dto.DonationUpdateRequest;
import com.auca.gabira_portal.exception.BadRequestException;
import com.auca.gabira_portal.exception.ResourceNotFoundException;
import com.auca.gabira_portal.model.Charity;
import com.auca.gabira_portal.model.Donation;
import com.auca.gabira_portal.model.DonationFrequency;
import com.auca.gabira_portal.model.DonationStatus;
import com.auca.gabira_portal.model.Donor;
import com.auca.gabira_portal.repository.CharityRepository;
import com.auca.gabira_portal.repository.DonationRepository;
import com.auca.gabira_portal.repository.DonorRepository;

@Service
public class DonationService {

    private static final BigDecimal MIN_AMOUNT = new BigDecimal("1000");
    private static final BigDecimal MAX_AMOUNT = new BigDecimal("10000000");

    private final DonationRepository donationRepository;
    private final DonorRepository donorRepository;
    private final CharityRepository charityRepository;

    public DonationService(DonationRepository donationRepository, DonorRepository donorRepository,
            CharityRepository charityRepository) {
        this.donationRepository = donationRepository;
        this.donorRepository = donorRepository;
        this.charityRepository = charityRepository;
    }

    @Transactional(readOnly = true)
    public List<DonationResponse> getAllDonations() {
        return donationRepository.findAllByOrderByDonationDateDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public DonationResponse getDonationById(UUID id) {
        Donation donation = findDonationOrThrow(id);
        return toResponse(donation);
    }

    @Transactional(readOnly = true)
    public List<DonationResponse> getDonationsByDonor(UUID donorId) {
        if (!donorRepository.existsById(donorId)) {
            throw new ResourceNotFoundException("Donor not found with id: " + donorId);
        }
        return donationRepository.findByDonorIdOrderByDonationDateDesc(donorId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<DonationResponse> getDonationsByCharity(UUID charityId) {
        if (!charityRepository.existsById(charityId)) {
            throw new ResourceNotFoundException("Charity not found with id: " + charityId);
        }
        return donationRepository.findByCharityIdOrderByDonationDateDesc(charityId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public DonationResponse createDonation(DonationRequest request) {
        if (request == null || request.getDonorId() == null || request.getCharityId() == null) {
            throw new BadRequestException("Donor ID and Charity ID are required.");
        }
        validateAmount(request.getAmount());

        Donor donor = donorRepository.findById(request.getDonorId())
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + request.getDonorId()));
        Charity charity = charityRepository.findById(request.getCharityId())
                .orElseThrow(() -> new ResourceNotFoundException("Charity not found with id: " + request.getCharityId()));

        Donation donation = new Donation();
        donation.setDonor(donor);
        donation.setCharity(charity);
        donation.setAmount(request.getAmount());
        donation.setDonationDate(LocalDate.now());
        donation.setStatus(DonationStatus.PENDING);
        donation.setFrequency(request.getFrequency() != null ? request.getFrequency() : DonationFrequency.ONCE);
        donation.setNote(request.getNote() != null ? request.getNote().trim() : "");

        return toResponse(donationRepository.save(donation));
    }

    @Transactional
    public DonationResponse updateDonation(UUID id, DonationUpdateRequest request) {
        if (request == null) {
            throw new BadRequestException("Update payload is required.");
        }

        Donation donation = findDonationOrThrow(id);
        if (donation.getStatus() == DonationStatus.COMPLETED) {
            throw new BadRequestException("Completed donations cannot be edited.");
        }

        if (request.getCharityId() != null) {
            Charity charity = charityRepository.findById(request.getCharityId())
                    .orElseThrow(() -> new ResourceNotFoundException(
                            "Charity not found with id: " + request.getCharityId()));
            donation.setCharity(charity);
        }
        if (request.getAmount() != null) {
            validateAmount(request.getAmount());
            donation.setAmount(request.getAmount());
        }
        if (request.getFrequency() != null) {
            donation.setFrequency(request.getFrequency());
        }
        if (request.getNote() != null) {
            donation.setNote(request.getNote().trim());
        }

        return toResponse(donationRepository.save(donation));
    }

    @Transactional
    public DonationResponse updateDonationStatus(UUID id, DonationStatus status) {
        if (status == null) {
            throw new BadRequestException("Status is required.");
        }
        Donation donation = findDonationOrThrow(id);
        donation.setStatus(status);
        return toResponse(donationRepository.save(donation));
    }

    @Transactional
    public void deleteDonation(UUID id) {
        Donation donation = findDonationOrThrow(id);
        donationRepository.delete(donation);
    }

    public DonationResponse toResponse(Donation donation) {
        return new DonationResponse(
                donation.getId(),
                donation.getDonor().getId(),
                donation.getDonor().getName(),
                donation.getCharity().getId(),
                donation.getCharity().getName(),
                donation.getCharity().getCategory(),
                donation.getAmount(),
                donation.getDonationDate(),
                donation.getStatus(),
                donation.getFrequency(),
                donation.getNote());
    }

    private Donation findDonationOrThrow(UUID id) {
        return donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found with id: " + id));
    }

    private void validateAmount(BigDecimal amount) {
        if (amount == null || amount.compareTo(MIN_AMOUNT) < 0 || amount.compareTo(MAX_AMOUNT) > 0) {
            throw new BadRequestException("Amount must be between 1,000 and 10,000,000 RWF.");
        }
    }
}
