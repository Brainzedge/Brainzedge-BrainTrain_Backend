package com.brainztalks.mvp.dto.request;
import jakarta.validation.constraints.*;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class SubmissionRequest {
    @NotBlank public String hackathonId;
    @NotBlank public String teamId;
    public String projectId;
    @NotBlank public String deployedUrl;
    @NotBlank public String githubUrl;
    @NotBlank public String architectureDiagramUrl;
    public String toolUsageReportUrl, painPointsReportUrl, description;
}
