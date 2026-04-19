package com.brainztalks.mvp.dto.response;
import lombok.*;
@Data @Builder @NoArgsConstructor @AllArgsConstructor
public class DashboardStats {
    private long totalProjects, activeProjects, deployedProjects;
    private long totalModules, publishedModules;
    private long totalTeams, totalHackathons, activeHackathons;
    private long totalUsers;
}
