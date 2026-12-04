package com.auca.gabira_portal.repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.auca.gabira_portal.model.Donation;
import com.auca.gabira_portal.model.DonationStatus;

@Repository
public interface DonationRepository extends JpaRepository<Donation, UUID> {
    List<Donation> findByDonorIdOrderByDonationDateDesc(UUID donorId);
    List<Donation> findByCharityIdOrderByDonationDateDesc(UUID charityId);
    List<Donation> findAllByOrderByDonationDateDesc();
    List<Donation> findByStatus(DonationStatus status);
    long countByStatus(DonationStatus status);

    @Query("SELECT COALESCE(SUM(d.amount), 0) FROM Donation d")
    BigDecimal sumTotalAmount();

    @Query("SELECT COALESCE(SUM(d.amount), 0) FROM Donation d WHERE d.status = :status")
    BigDecimal sumAmountByStatus(@Param("status") DonationStatus status);
}
