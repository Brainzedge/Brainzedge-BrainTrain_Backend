package com.brainztalks.mvp.repository;
import com.brainztalks.mvp.entity.ReusableModule;
import com.brainztalks.mvp.enums.ModuleCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface ReusableModuleRepository extends JpaRepository<ReusableModule, String> {
    List<ReusableModule> findByPublishedTrue();
    List<ReusableModule> findByCategory(ModuleCategory category);
    List<ReusableModule> findByCreatedById(String userId);
    @Query("SELECT r FROM ReusableModule r WHERE r.published = true ORDER BY r.reuseCount DESC")
    List<ReusableModule> findTopByReuseCount();
}
