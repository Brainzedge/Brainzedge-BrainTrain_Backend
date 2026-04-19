package com.brainztalks.mvp.repository;
import com.brainztalks.mvp.entity.MvpProject;
import com.brainztalks.mvp.enums.MvpStatus;
import com.brainztalks.mvp.enums.MvpScenario;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface MvpProjectRepository extends JpaRepository<MvpProject, String> {
    List<MvpProject> findByStatus(MvpStatus status);
    List<MvpProject> findByScenario(MvpScenario scenario);
    List<MvpProject> findByTeamId(String teamId);
    long countByStatus(MvpStatus status);
}
