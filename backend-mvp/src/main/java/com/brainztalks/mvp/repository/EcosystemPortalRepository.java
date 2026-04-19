package com.brainztalks.mvp.repository;

import com.brainztalks.mvp.entity.EcosystemPortal;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EcosystemPortalRepository extends JpaRepository<EcosystemPortal, String> {
    List<EcosystemPortal> findByActiveTrue();
    Optional<EcosystemPortal> findBySubdomain(String subdomain);
    List<EcosystemPortal> findByCategory(String category);
}
