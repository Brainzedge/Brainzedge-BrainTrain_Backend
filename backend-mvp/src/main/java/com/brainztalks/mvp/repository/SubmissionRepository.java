package com.brainztalks.mvp.repository;
import com.brainztalks.mvp.entity.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface SubmissionRepository extends JpaRepository<Submission, String> {
    List<Submission> findByHackathonId(String hackathonId);
    List<Submission> findByTeamId(String teamId);
    List<Submission> findByEvaluatedFalse();
}
