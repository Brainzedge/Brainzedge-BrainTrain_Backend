package com.braintrainllp.repository;
import com.braintrainllp.entity.CorporateService;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface CorporateServiceRepository extends JpaRepository<CorporateService, String> {
    List<CorporateService> findByActiveTrueOrderByOrderIndexAsc();
}
