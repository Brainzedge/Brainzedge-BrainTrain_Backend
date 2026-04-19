package com.brainztalks.mvp.dto.request;
import com.brainztalks.mvp.enums.MvpScenario;
import com.brainztalks.mvp.enums.MvpStatus;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class MvpProjectRequest {
    @NotBlank public String title;
    public String description, teamId, githubUrl, deployedUrl, architectureDiagramUrl;
    public MvpScenario scenario;
    public MvpStatus status;
    public Integer progressPercent;
    public LocalDateTime deadline;
    public List<String> selectedModules;
}
