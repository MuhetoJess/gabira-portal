package com.auca.gabira_portal.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.auca.gabira_portal.model.Charity;

@Repository
public interface CharityRepository extends JpaRepository<Charity, UUID> {
    Optional<Charity> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    boolean existsByRegNumberIgnoreCase(String regNumber);
    List<Charity> findByCategoryIgnoreCase(String category);
    List<Charity> findByNameContainingIgnoreCase(String name);
}
