package com.brainztalks.mvp.dto.request;
import com.brainztalks.mvp.enums.HackathonStatus;
import jakarta.validation.constraints.*;
import lombok.*;
import java.time.LocalDateTime;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class HackathonRequest {
    @NotBlank public String title;
    public String description, theme, prizePool;
    public Integer maxTeams, teamSize;
    public LocalDateTime startDate, endDate, reviewEndDate, registrationDeadline;
    public HackathonStatus status;
    public boolean registrationOpen;
}
