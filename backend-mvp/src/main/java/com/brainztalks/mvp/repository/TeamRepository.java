package com.brainztalks.mvp.repository;
import com.brainztalks.mvp.entity.Team;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface TeamRepository extends JpaRepository<Team, String> {
    List<Team> findByActiveTrue();
    List<Team> findByLeadId(String leadId);
}
