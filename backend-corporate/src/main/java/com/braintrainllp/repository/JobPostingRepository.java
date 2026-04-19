package com.braintrainllp.repository;
import com.braintrainllp.entity.JobPosting;
import com.braintrainllp.enums.JobStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.*;
@Repository
public interface JobPostingRepository extends JpaRepository<JobPosting, String> {
    List<JobPosting> findByStatusOrderByCreatedAtDesc(JobStatus status);
    Optional<JobPosting> findBySlug(String slug);
}
