package com.braintrainllp.repository;
import com.braintrainllp.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, String> {
    List<JobApplication> findByJobIdOrderByAppliedAtDesc(String jobId);
    List<JobApplication> findAllByOrderByAppliedAtDesc();
}
