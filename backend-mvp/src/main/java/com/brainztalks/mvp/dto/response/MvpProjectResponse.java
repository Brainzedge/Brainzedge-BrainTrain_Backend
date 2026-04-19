package com.brainztalks.mvp.dto.response;
import com.brainztalks.mvp.enums.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class MvpProjectResponse {
    private String id, title, description;
    private MvpScenario scenario;
    private MvpStatus status;
    private String teamId, teamName;
    private String githubUrl, deployedUrl, architectureDiagramUrl;
    private Integer progressPercent;
    private List<String> selectedModules;
    private LocalDateTime deadline, deployedAt, createdAt;
}
