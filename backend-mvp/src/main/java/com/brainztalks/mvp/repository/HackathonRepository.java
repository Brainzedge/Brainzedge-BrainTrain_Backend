package com.brainztalks.mvp.repository;
import com.brainztalks.mvp.entity.Hackathon;
import com.brainztalks.mvp.enums.HackathonStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface HackathonRepository extends JpaRepository<Hackathon, String> {
    List<Hackathon> findByStatus(HackathonStatus status);
    List<Hackathon> findByRegistrationOpenTrue();
}
