package com.braintrainllp.dto.response;
import com.braintrainllp.enums.JobStatus;
import lombok.*;
import java.time.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class JobPostingResponse {
    private String id, title, slug, department, location, jobType, experience;
    private String description, requirements, responsibilities, benefits, salaryRange;
    private JobStatus status;
    private LocalDate deadline;
    private LocalDateTime createdAt;
}
