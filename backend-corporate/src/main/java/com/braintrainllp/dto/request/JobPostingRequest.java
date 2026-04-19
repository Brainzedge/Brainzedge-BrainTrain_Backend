package com.braintrainllp.dto.request;
import com.braintrainllp.enums.JobStatus;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDate;
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobPostingRequest {
    @NotBlank public String title;
    public String department, location, jobType, experience;
    @NotBlank public String description;
    public String requirements, responsibilities, benefits, salaryRange;
    public JobStatus status;
    public LocalDate deadline;
}
