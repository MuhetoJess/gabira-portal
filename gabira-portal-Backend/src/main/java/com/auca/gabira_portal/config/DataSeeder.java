package com.auca.gabira_portal.config;

import java.math.BigDecimal;
import java.time.LocalDate;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.auca.gabira_portal.model.Admin;
import com.auca.gabira_portal.model.Charity;
import com.auca.gabira_portal.model.Donation;
import com.auca.gabira_portal.model.DonationFrequency;
import com.auca.gabira_portal.model.DonationStatus;
import com.auca.gabira_portal.model.Donor;
import com.auca.gabira_portal.repository.AdminRepository;
import com.auca.gabira_portal.repository.CharityRepository;
import com.auca.gabira_portal.repository.DonationRepository;
import com.auca.gabira_portal.repository.DonorRepository;

@Component
public class DataSeeder implements CommandLineRunner {

    private final DonorRepository donorRepository;
    private final CharityRepository charityRepository;
    private final AdminRepository adminRepository;
    private final DonationRepository donationRepository;

    public DataSeeder(DonorRepository donorRepository, CharityRepository charityRepository,
            AdminRepository adminRepository, DonationRepository donationRepository) {
        this.donorRepository = donorRepository;
        this.charityRepository = charityRepository;
        this.adminRepository = adminRepository;
        this.donationRepository = donationRepository;
    }

    @Override
    public void run(String... args) {
        if (adminRepository.count() == 0) {
            Admin admin = new Admin();
            admin.setName("Gabira Admin");
            admin.setEmail("admin@gabiragiving.rw");
            admin.setPassword("Admin123");
            admin.setRoleTitle("Platform Admin");
            admin.setJoinedDate(LocalDate.of(2025, 10, 1));
            adminRepository.save(admin);
        }

        Donor alice = donorRepository.findByEmailIgnoreCase("alice@example.com").orElse(null);
        if (alice == null && donorRepository.count() == 0) {
            alice = new Donor();
            alice.setName("Alice Uwase");
            alice.setEmail("alice@example.com");
            alice.setPassword("Alice123");
            alice.setPhone("0788111222");
            alice.setJoinedDate(LocalDate.of(2026, 1, 12));
            alice = donorRepository.save(alice);

            Donor jean = new Donor();
            jean.setName("Jean Mugisha");
            jean.setEmail("jean@example.com");
            jean.setPassword("Jean123");
            jean.setPhone("0788333444");
            jean.setJoinedDate(LocalDate.of(2026, 2, 3));
            jean = donorRepository.save(jean);

            Charity hope = new Charity();
            hope.setName("Hope for Children Rwanda");
            hope.setRegNumber("NGO-2019-004");
            hope.setEmail("hope@example.org");
            hope.setPassword("Hope123");
            hope.setCategory("Child Welfare");
            hope.setJoinedDate(LocalDate.of(2025, 11, 20));
            hope = charityRepository.save(hope);

            Charity water = new Charity();
            water.setName("Clean Water Initiative");
            water.setRegNumber("NGO-2020-017");
            water.setEmail("water@example.org");
            water.setPassword("Water123");
            water.setCategory("Environment");
            water.setJoinedDate(LocalDate.of(2025, 8, 14));
            water = charityRepository.save(water);

            if (donationRepository.count() == 0) {
                saveDonation(alice, hope, "25000", LocalDate.of(2026, 8, 1),
                        DonationStatus.COMPLETED, DonationFrequency.ONCE, "For school supplies");
                saveDonation(alice, water, "15000", LocalDate.of(2026, 8, 20),
                        DonationStatus.COMPLETED, DonationFrequency.ONCE, "");
                saveDonation(jean, hope, "50000", LocalDate.of(2026, 9, 5),
                        DonationStatus.PENDING, DonationFrequency.MONTHLY, "Monthly pledge");
                saveDonation(jean, water, "10000", LocalDate.of(2026, 9, 10),
                        DonationStatus.COMPLETED, DonationFrequency.ONCE, "");
                saveDonation(jean, hope, "20000", LocalDate.of(2026, 9, 15),
                        DonationStatus.PENDING, DonationFrequency.ONCE, "Back to school drive");
            }
        }
    }

    private void saveDonation(Donor donor, Charity charity, String amount, LocalDate date,
            DonationStatus status, DonationFrequency frequency, String note) {
        Donation donation = new Donation();
        donation.setDonor(donor);
        donation.setCharity(charity);
        donation.setAmount(new BigDecimal(amount));
        donation.setDonationDate(date);
        donation.setStatus(status);
        donation.setFrequency(frequency);
        donation.setNote(note);
        donationRepository.save(donation);
    }
}
