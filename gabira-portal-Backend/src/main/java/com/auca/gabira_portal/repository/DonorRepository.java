package com.auca.gabira_portal.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.auca.gabira_portal.model.Donor;

@Repository
public interface DonorRepository extends JpaRepository<Donor, UUID> {
    Optional<Donor> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    List<Donor> findByNameContainingIgnoreCase(String name);
}
