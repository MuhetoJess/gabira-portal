package com.auca.gabira_portal.service;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.auca.gabira_portal.dto.CharitySummaryDto;
import com.auca.gabira_portal.dto.PlatformStatsDto;
import com.auca.gabira_portal.exception.ResourceNotFoundException;
import com.auca.gabira_portal.model.Charity;
import com.auca.gabira_portal.repository.CharityRepository;
import com.auca.gabira_portal.repository.DonationRepository;
import com.auca.gabira_portal.repository.DonorRepository;

@Service
public class CharityService {

    private final CharityRepository charityRepository;
    private final DonorRepository donorRepository;
    private final DonationRepository donationRepository;

    public CharityService(CharityRepository charityRepository, DonorRepository donorRepository,
            DonationRepository donationRepository) {
        this.charityRepository = charityRepository;
        this.donorRepository = donorRepository;
        this.donationRepository = donationRepository;
    }

    @Transactional(readOnly = true)
    public List<CharitySummaryDto> getAllCharities() {
        return charityRepository.findAll()
                .stream()
                .map(this::toSummaryDto)
                .toList();
    }

    @Transactional(readOnly = true)
    public CharitySummaryDto getCharityById(UUID id) {
        Charity charity = charityRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Charity not found with id: " + id));
        return toSummaryDto(charity);
    }

    @Transactional(readOnly = true)
    public PlatformStatsDto getPlatformStats() {
        BigDecimal totalAmount = donationRepository.sumTotalAmount();
        long donorCount = donorRepository.count();
        long charityCount = charityRepository.count();
        return new PlatformStatsDto(totalAmount, donorCount, charityCount);
    }

    public CharitySummaryDto toSummaryDto(Charity charity) {
        return new CharitySummaryDto(
                charity.getId(),
                charity.getName(),
                charity.getRegNumber(),
                charity.getEmail(),
                charity.getCategory(),
                charity.getJoinedDate());
    }
}
